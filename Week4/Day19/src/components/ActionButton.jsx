export default function ActionButton({ children, onClick }) {
  return <button className="button" type="button" onClick={onClick}>{children}</button>;
}
