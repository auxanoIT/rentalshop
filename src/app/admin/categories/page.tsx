import { createCategoryAction, updateCategoryAction } from "@/app/admin/actions";
import { AdminShell } from "@/components/admin/admin-shell";
import { AutoSlugInput } from "@/components/admin/auto-slug-input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { requireAdminPage } from "@/lib/server/auth/page";
import { hasDatabaseUrl } from "@/lib/server/db/prisma";
import { getCategories } from "@/lib/server/modules/categories/category.service";

export default async function AdminCategoriesPage({
  searchParams
}: {
  searchParams?: Promise<{ error?: string; saved?: string }>;
}) {
  const session = await requireAdminPage();
  const [categories, query] = await Promise.all([
    getCategories(),
    searchParams ? searchParams : Promise.resolve({} as { error?: string; saved?: string })
  ]);
  const databaseReady = hasDatabaseUrl();

  return (
    <AdminShell session={session}>
      <h2 className="text-2xl font-semibold">Categories</h2>
      {query.saved ? (
        <div className="mt-4 rounded-md border border-[#b8e2c7] bg-[#edfdf3] px-4 py-3 text-sm text-[#166534]">
          Category saved.
        </div>
      ) : null}
      {query.error === "database" ? (
        <div className="mt-4 rounded-md border border-[#f0d48a] bg-[#fff9e8] px-4 py-3 text-sm text-[#6f4a00]">
          Category changes require a configured Neon database.
        </div>
      ) : null}
      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-3">
          {categories.map((category) => {
            const updateAction = updateCategoryAction.bind(null, category.id);
            return (
              <Card key={category.id}>
                <CardContent className="grid gap-4 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">{category.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
                    </div>
                    <Badge variant={category.status === "ACTIVE" ? "success" : "warning"}>{category.status}</Badge>
                  </div>
                  <form action={updateAction} className="grid gap-3">
                    <div className="grid gap-3 md:grid-cols-2">
                      <div className="grid gap-2">
                        <Label htmlFor={`category-name-${category.id}`}>Name</Label>
                        <Input id={`category-name-${category.id}`} name="name" defaultValue={category.name} disabled={!databaseReady} required />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor={`category-slug-${category.id}`}>Slug</Label>
                        <AutoSlugInput
                          id={`category-slug-${category.id}`}
                          name="slug"
                          sourceInputId={`category-name-${category.id}`}
                          defaultValue={category.slug}
                          disabled={!databaseReady}
                          required
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor={`category-description-${category.id}`}>Description</Label>
                      <Textarea id={`category-description-${category.id}`} name="description" defaultValue={category.description ?? ""} disabled={!databaseReady} />
                    </div>
                    <div className="grid gap-3 md:grid-cols-3">
                      <div className="grid gap-2">
                        <Label htmlFor={`category-status-${category.id}`}>Status</Label>
                        <Select id={`category-status-${category.id}`} name="status" defaultValue={category.status} disabled={!databaseReady}>
                          <option value="ACTIVE">ACTIVE</option>
                          <option value="REQUEST_ONLY">REQUEST_ONLY</option>
                          <option value="COMING_SOON">COMING_SOON</option>
                          <option value="HIDDEN">HIDDEN</option>
                        </Select>
                      </div>
                      <div className="grid gap-2 md:col-span-2">
                        <Label htmlFor={`category-seo-title-${category.id}`}>SEO title</Label>
                        <Input id={`category-seo-title-${category.id}`} name="seoTitle" defaultValue={category.seoTitle ?? ""} disabled={!databaseReady} />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor={`category-seo-description-${category.id}`}>SEO description</Label>
                      <Textarea id={`category-seo-description-${category.id}`} name="seoDescription" defaultValue={category.seoDescription ?? ""} disabled={!databaseReady} />
                    </div>
                    <Button type="submit" size="sm" disabled={!databaseReady}>
                      Update category
                    </Button>
                  </form>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <form action={createCategoryAction} className="grid h-fit gap-4 rounded-lg border bg-card p-5">
          <h3 className="font-semibold">Create category</h3>
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="slug">Slug</Label>
            <AutoSlugInput id="slug" name="slug" sourceInputId="name" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="status">Status</Label>
            <Select id="status" name="status" defaultValue="ACTIVE">
              <option value="ACTIVE">ACTIVE</option>
              <option value="REQUEST_ONLY">REQUEST_ONLY</option>
              <option value="COMING_SOON">COMING_SOON</option>
              <option value="HIDDEN">HIDDEN</option>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="seoTitle">SEO title</Label>
            <Input id="seoTitle" name="seoTitle" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="seoDescription">SEO description</Label>
            <Textarea id="seoDescription" name="seoDescription" />
          </div>
          <Button type="submit" disabled={!databaseReady}>
            Save category
          </Button>
        </form>
      </div>
    </AdminShell>
  );
}
