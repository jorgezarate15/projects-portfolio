function Icon({ icon: IconComponent, size = 20, ...props }) {
  return (
    <IconComponent
      aria-hidden="true"
      focusable="false"
      size={size}
      {...props}
    />
  );
}

export default Icon;
