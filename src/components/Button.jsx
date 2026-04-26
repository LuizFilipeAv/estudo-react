function Button(props) {
  return (
    <button
      {...props}
      // Aqui estamos juntando as classes padrão com as classes que vierem nas props
      className={`bg-slate-400 p-2 rounded-md text-white ${props.className || ""}`}
    >
      {props.children}
    </button>
  );
}

export default Button;
