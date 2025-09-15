import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-slate-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href={"/"} className="text-white font-bold text-xl">
          SIMA-IT
        </Link>
        <Link href={"/assets/new"} className="bg-white p-2 rounded">
          Tambah Aset
        </Link>
      </div>
    </nav>
  );
}