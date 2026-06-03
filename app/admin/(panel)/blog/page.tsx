import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AdminHeader, StatusBadge } from "@/components/admin/status-badge";
import { getBlogPosts } from "@/lib/queries";

export const dynamic = "force-dynamic";

const th = "text-[10px] uppercase tracking-[0.15em] text-muted-foreground";

export default async function AdminBlogPage() {
  const posts = await getBlogPosts();
  return (
    <>
      <AdminHeader title="Blog Posts" />
      <div className="overflow-hidden rounded-md border border-white/5 bg-card">
        {posts.length === 0 ? (
          <p className="p-8 text-sm text-muted-foreground">
            No blog posts yet.
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className={`px-5 ${th}`}>Title</TableHead>
                <TableHead className={th}>Category</TableHead>
                <TableHead className={th}>Date</TableHead>
                <TableHead className={th}>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {posts.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="max-w-md px-5 font-semibold whitespace-normal">
                    {p.title}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {p.category}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {p.date}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={p.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </>
  );
}
