import { dependencies } from "../../package.json";

const sources = import.meta.glob(
  [
    "../components/ui/{Alert,Avatar,Badge,Button,Card,Checkbox,Divider,EmptyState,IconButton,Input,Loader,LumaSpin,Modal,Radio,SectionTitle,Select,TagButton,Textarea,Toggle,Tooltip}.{jsx,css,module.css}",
    "../components/sections/HeroVariants.{jsx,module.css}",
    "../components/cards/{Blog,Experience,Process,Project,Skill,Stat,Testimonial}Card.{jsx,module.css}",
    "../components/icons/{BrandTile,Character,GeometricIcons,SiteIcons,SolidControls}.jsx",
    "../components/icons/{Character.css,characters.js}",
    "../styles/{global,palette}.css",
  ],
  { query: "?raw", import: "default", eager: true },
);

const globalStyles = "../styles/global.css";

function resolveSource(from, specifier) {
  const path = new URL(specifier, `https://source.local/src/pages/${from}`).pathname.replace("/src/", "../");
  return [path, `${path}.jsx`, `${path}.js`, `${path}/index.jsx`].find((file) => Object.hasOwn(sources, file));
}

export function getCodeFiles({ code, imports, state = [] }) {
  const included = new Set();
  const packages = new Set(["react", "react-dom"]);

  function visit(file) {
    if (!file || included.has(file)) return;
    included.add(file);

    for (const [, specifier] of sources[file].matchAll(/\b(?:from|import)\s*["']([^"']+)["']/g)) {
      if (specifier.startsWith(".")) {
        visit(resolveSource(file, specifier));
      } else {
        const name = specifier.startsWith("@") ? specifier.split("/").slice(0, 2).join("/") : specifier.split("/")[0];
        if (Object.hasOwn(dependencies, name)) packages.add(name);
      }
    }
  }

  for (const specifier of Object.keys(imports)) {
    if (specifier.startsWith(".")) visit(resolveSource("../Example.jsx", specifier));
    else if (Object.hasOwn(dependencies, specifier)) packages.add(specifier);
  }
  visit(globalStyles);
  visit("../styles/palette.css");

  const usage = [
    ...Object.entries(imports).map(([specifier, names]) => `import ${names} from "${specifier}";`),
    'import "./styles/global.css";',
    "",
    "export default function Example() {",
    ...state.map((line) => `  ${line}`),
    ...(state.length ? [""] : []),
    "  return (",
    "    <>",
    ...code.trim().split("\n").map((line) => `      ${line}`),
    "    </>",
    "  );",
    "}",
  ].join("\n");

  return [
    { path: "src/Example.jsx", code: usage },
    ...Array.from(included, (file) => ({ path: file.replace("../", "src/"), code: sources[file] })),
    {
      path: "Setup.txt",
      code: [
        "Use a React project with JSX and CSS Modules support, such as Vite.",
        "Keep the source paths shown in the file picker and render src/Example.jsx.",
        "",
        "Install the runtime dependencies:",
        `npm install ${Array.from(packages, (name) => `${name}@${dependencies[name]}`).join(" ")}`,
        "",
        "For the same typography, load Geist and Geist Mono in your page.",
      ].join("\n"),
    },
  ];
}
