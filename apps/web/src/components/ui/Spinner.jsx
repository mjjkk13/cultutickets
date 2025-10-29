export default function Spinner({ size = 'md' }) {
  const sizes = { sm: 'loading-sm', md: 'loading-md', lg: 'loading-lg' };
  return <span className={`loading loading-spinner text-primary ${sizes[size]}`} />;
}
