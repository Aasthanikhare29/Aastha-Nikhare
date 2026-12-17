import LumaSpin from "../../components/ui/LumaSpin";

export default function AdminLoader({ size = 40 }) {
  return (
    <div className="admin-loading">
      <LumaSpin size={size} />
    </div>
  );
}
