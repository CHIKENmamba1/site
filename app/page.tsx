import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
    <div>
      

        <h1>Главная страница</h1>
        <nav className="flex flex-col"> 
          
        <Link href="/about">ссылка на стравницу с описанием </Link>
        <Link href="/about/test">ссылка на стравницу где тест </Link>
        <a href="/users/profile">Профиль</a>
      </nav>





    </div>
  )
}
