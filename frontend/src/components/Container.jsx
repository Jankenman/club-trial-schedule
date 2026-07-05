const Container = ({ children, className, ...rest }) => {
  return (
    <div className={`mx-auto max-w-4xl px-3 ${className || ""}`} {...rest}>
      {children}
    </div>
  );
};

export { Container };
