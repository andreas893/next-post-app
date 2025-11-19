// Async Server Component - fetches user data on the server
import Image from "next/image";
import styles from "./UserAvatar.module.css";

export default async function userAvatar({ uid }) {
  const url = `${process.env.NEXT_PUBLIC_FB_DB_URL}/users/${uid}.json`;

  // Fetch user data - runs on server, not sent to client
  const response = await fetch(url);
  const user = await response.json();

  return (
    <div className="flex items-center gap-3 mb-3">
      <Image src={user?.image} alt={user?.name} width={40} height={40} className="width-[40px] height-[40px] rounded object-cover shrink-0" />
      <span className="flex flex-col gap-0.5">
        <h3 className="text-sm font-semibold m-0 text-black leading-tight">{user?.name}</h3>
        <p className="text-xs m-0 text-[#666] leading-tight">{user?.title}</p>
      </span>
    </div>
  );
}
