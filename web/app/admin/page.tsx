import { AdminBannerForm } from "@/components/AdminBannerForm";
import { AdminLogoutButton } from "@/components/AdminLogoutButton";
import { AdminSeedButton } from "@/components/AdminSeedButton";
import { listAllMembers } from "@/lib/members";
import { getSiteBanner } from "@/lib/site-banner";
import type { Member } from "@/lib/types";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const [memberResult, banner] = await Promise.all([
    listAllMembers().then(
      (members) => ({ members, failed: false }),
      () => ({ members: [] as Member[], failed: true }),
    ),
    getSiteBanner(),
  ]);
  const { members, failed } = memberResult;

  return (
    <div className="admin-shell">
      <header style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <h1>Member admin</h1>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Link href="/">View site</Link>
          {!failed && <Link href="/admin/members/new">Add member</Link>}
          <AdminLogoutButton />
        </div>
      </header>

      {failed ? (
        <div role="alert" className="admin-status">
          <p>You are signed in, but the member database could not be reached. Member editing is temporarily unavailable.</p>
          <p>Check the MongoDB connection credentials and network access in the hosting settings, then retry.</p>
          <a href="/admin">Retry loading CMS</a>
        </div>
      ) : <>
      <p>
        Upload photos via member edit — server compresses to 512×512 WebP and stores on Vercel Blob. MongoDB Atlas
        holds member text and avatar URLs.
      </p>

      <AdminSeedButton />

      <AdminBannerForm imageUrl={banner.imageUrl} alt={banner.alt} />

      <table className="admin-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Name</th>
            <th>Category</th>
            <th>Published</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {members.map((m) => (
            <tr key={m.slug}>
              <td>{m.sortOrder}</td>
              <td>{m.name}</td>
              <td>{m.category}</td>
              <td>{m.published ? "Yes" : "No"}</td>
              <td>
                <Link href={`/admin/members/${m.slug}`}>Edit</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </>}
    </div>
  );
}
