import CommunityNav from "../components/community/CommunityNav";

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <CommunityNav />
      {children}
    </>
  );
}
