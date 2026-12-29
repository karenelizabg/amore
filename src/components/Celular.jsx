/* Marco de teléfono: lo que reciba se ve dentro de la pantalla. */
export default function Celular({ className = '', children }) {
  return (
    <div className={`phone ${className}`.trim()}>
      <div className="phone-cuerpo">
        <div className="phone-pantalla">{children}</div>
        <span className="phone-isla" />
      </div>
    </div>
  );
}
