import { Loading } from "@/components/Mobile";
export default function Pending() {
  return (
    <div className="stack p-4">
      <Loading />
      <Loading />
      <Loading />
    </div>
  );
}
