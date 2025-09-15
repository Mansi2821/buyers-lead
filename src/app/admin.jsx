import { getSession } from "next-auth/react";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default function Admin({ properties }) {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Property Submissions</h1>
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">City</th>
            <th className="border p-2">Type</th>
            <th className="border p-2">BHK</th>
            <th className="border p-2">Purpose</th>
            <th className="border p-2">Budget</th>
            <th className="border p-2">Timeline</th>
          </tr>
        </thead>
        <tbody>
          {properties.map((p) => (
            <tr key={p.id}>
              <td className="border p-2">{p.fullName}</td>
              <td className="border p-2">{p.email}</td>
              <td className="border p-2">{p.phone}</td>
              <td className="border p-2">{p.city}</td>
              <td className="border p-2">{p.propertyType}</td>
              <td className="border p-2">{p.bhk}</td>
              <td className="border p-2">{p.purpose}</td>
              <td className="border p-2">{p.budgetMin} - {p.budgetMax}</td>
              <td className="border p-2">{p.timeline}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export async function getServerSideProps(context) {
  const session = await getSession(context);

  if (!session) {
    return {
      redirect: { destination: "/auth/signin", permanent: false },
    };
  }

  const properties = await prisma.property.findMany({ orderBy: { createdAt: "desc" } });
  return { props: { properties: JSON.parse(JSON.stringify(properties)) } };
}

