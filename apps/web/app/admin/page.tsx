export default function AdminLogin() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <form className="bg-white shadow rounded-xl p-6 w-full max-w-sm space-y-4">
        <h2 className="text-xl font-semibold">Админ нэвтрэх</h2>
        <input placeholder="И-мэйл" className="w-full border rounded px-3 py-2"/>
        <input placeholder="Нууц үг" type="password" className="w-full border rounded px-3 py-2"/>
        <button className="w-full bg-black text-white rounded py-2">Нэвтрэх</button>
        <p className="text-xs text-gray-500">*Mock UI — Auth хэрэгжүүлэлт backend-д.</p>
      </form>
    </div>
  );
}
