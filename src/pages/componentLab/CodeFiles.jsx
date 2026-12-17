import { useEffect, useRef, useState } from "react";
import { X } from "../../components/icons/GeometricIcons";
import styles from "../Components.module.css";

// Every source file an example needs, in a drawer.
export default function CodeFiles({ title, snippet, onClose }) {
  const dialogRef = useRef(null);
  const codeRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [selected, setSelected] = useState(0);
  const [failed, setFailed] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const file = files[selected];

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  useEffect(() => {
    let active = true;
    import("../componentCodeFiles")
      .then(({ getCodeFiles }) => { if (active) setFiles(getCodeFiles(snippet)); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [snippet]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(file.code);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Couldn’t copy. Select the code and copy it by hand.");
    }
  }

  return (
    <dialog ref={dialogRef} className={styles.drawer} aria-labelledby="code-files-title" onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current.close(); }}>
      <div className={styles.drawerInner}>
        <header>
          <h2 id="code-files-title">{title} files</h2>
          <button type="button" onClick={copy} disabled={!file}>{copyStatus === "Copied" ? "Copied" : "Copy file"}</button>
          <button type="button" aria-label="Close" onClick={() => dialogRef.current.close()}><X size={18} /></button>
        </header>
        {file && (
          <label>
            File
            <select value={selected} onChange={(event) => {
              setSelected(Number(event.target.value));
              setCopyStatus("");
              codeRef.current.scrollTop = 0;
            }}>
              {files.map(({ path }, index) => <option key={path} value={index}>{path}</option>)}
            </select>
          </label>
        )}
        <p role="status" className={copyStatus.startsWith("Couldn") ? undefined : "visually-hidden"}>{copyStatus}</p>
        <div className={styles.drawerCode} ref={codeRef} tabIndex={0} role="region" aria-label={file?.path ?? "Source"}>
          {file ? <pre><code>{file.code.trimEnd()}</code></pre>
            : <p role="status">{failed ? "The source files didn’t load. Close this and try again." : "Loading source files"}</p>}
        </div>
      </div>
    </dialog>
  );
}
