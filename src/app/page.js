// import Image from "next/image";
import Link from "next/link";
// import styles from "./page.module.css";

export default function Home() {
  return (
    <>
    <h1>Home Page</h1>
    <Link href="/about">About Page</Link>
    <Link href="/posts">Blog</Link>
    </>
  );
}
