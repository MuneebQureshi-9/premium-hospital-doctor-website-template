export default function Logo({ className = "h-12" }: { className?: string }) {
  return <img src={`${import.meta.env.BASE_URL}logo.png`} alt="JS Hospital logo" className={`${className} w-auto`} width={900} height={694} />;
}
