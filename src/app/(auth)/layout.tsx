export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main className="login">{children}</main>;
}
