import { BusinessCard } from "@/components/cards/business-card";
import { getBusinessCategories } from "@/lib/categories";
import { getBusinesses } from "@/lib/businesses";

export default async function DirectoryPage({
  searchParams,
}: {
  searchParams?: Promise<{
    search?: string;
    city?: string;
    state?: string;
    category_id?: string;
    verified_only?: string;
  }>;
}) {
  const params = (await searchParams) || {};

  const items = await getBusinesses({
    search: params.search,
    city: params.city,
    state: params.state,
    category_id: params.category_id,
    verified_only: params.verified_only === "true",
  });

  const categories = await getBusinessCategories();

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <h1>Directory</h1>
      <p>Searchable business and services directory.</p>
      <p style={{ fontWeight: 600 }}>Business count: {items.length}</p>

      <form
        method="get"
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr auto",
          gap: 12,
          marginTop: 24,
        }}
      >
        <input name="search" placeholder="Search businesses" defaultValue={params.search || ""} />
        <input name="city" placeholder="City" defaultValue={params.city || ""} />
        <input name="state" placeholder="State" defaultValue={params.state || ""} />
        <select name="category_id" defaultValue={params.category_id || ""}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="checkbox"
            name="verified_only"
            value="true"
            defaultChecked={params.verified_only === "true"}
          />
          Verified only
        </label>
        <button type="submit">Search</button>
      </form>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: 16,
          marginTop: 24,
        }}
      >
        {items.map((item) => (
          <BusinessCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}