'use client';
import { useRouter } from "next/navigation";

export default function RemoveBtn({ id }) {
    const router = useRouter();
    const removeAsset = async () => {
        const confirmed = confirm("Are you sure?");
        if (confirmed) {
            const res = await fetch(`/api/assets?id=${id}`, { method: "DELETE" });
            if (res.ok) {
                router.refresh();
            }
        }
    };
    return <button onClick={removeAsset} className="bg-red-500 text-white px-4 py-2 rounded">Delete</button>;
}