// /app/posts/[post]/page.js
import { db } from "@/utils/dbConn";
import { revalidatePath } from "next/cache";
// import { redirect } from "next/navigation";
import Link from "next/link";
import { Query } from "pg";
import Image from "next/image";
// import Form from "@/components/Form";

async function PostPage({ params }) {
    const slug = await params;
    console.log(slug);

    // todo: render page with image, comments and form from two db tables!
    // ! select comments using post id that apply to individual blog post, relational query
    // query our database and wrangle data
    const query = await db.query(`SELECT * FROM blogpost WHERE id = $1`, [`${slug.post}`]);
    const data = query.rows;
    console.log(data);

    async function handleSubmit(rawFormData) {
        "use server";
        // console.log(`raw form data - ${rawFormData}`);
        const formValues = {
            userName: rawFormData.get("userName"),
            userComment: rawFormData.get("userComment")
        };

        // console.log(`form values - ${formValues}`);
        // console.log(slug.post);

        // db.query(
        //     `INSERT INTO blogcomments (name, comment) VALUES ($1, $2)`,
        //     [
        //         formValues.userName,
        //         formValues.userComment
        //     ],
        // );
        // revalidate the data in rollercoasters
        // revalidatePath("/post");
        // revalidatePath("/posts");
        // extra UX touch: redirect the user to the posts page
        // redirect("/posts");
    }

    const imageStyle = {
        borderRadius: '20px',
        border: '5px solid #000',
        width: '100%',
        height: 'auto',
        maxWidth: '800px',
        margin: 'auto',
    }

    return (
        <div>
            <Link href="/">Home Page</Link>
            <Link href="/posts">Blog</Link>
            <h1>Post {data[0].id}</h1>
            <h2>{data[0].title}</h2>
            <p>{data[0].content}</p>
            <Image
                style={imageStyle}
                src={data[0].url}
                alt={data[0].title}
                width={600}
                height={400}
            />
            {/* <Form /> */}
            <form action={handleSubmit}>
                <label htmlFor="userName">name</label>
                <input type="text" name="userName" required />
                <label htmlFor="userComment">comment</label>
                <input type="text" name="userComment" required />
                {/* <Button /> */}
                <button>Submit</button>
            </form>
        </div>
    );
}

export default PostPage


// //TODO: implement a form to collect new rollercoasters data
// import { db } from "@/utils/dbConnection";
// import { revalidatePath } from "next/cache";
// import { redirect } from "next/navigation";

// export default function NewRollercoasterPage() {
//forms in React client --> event (onSubmit), state and useState (store and control form values), track changes (onChange event)
//All the tools we used in the client to handle form submissions are not available in the server

//in the server
//to handle the form submission --> a server function
//a server function is an async function that executes in the server specifically
//   async function handleSubmit(rawFormData) {
//     "use server";
//the formData parameter will be a placeholder for the user's input
//storing form values --> object
//     console.log(rawFormData);
//     const formValues = {
//       rollercoasterName: rawFormData.get("rollercoasterName"),
//       height: rawFormData.get("height"),
//       country: rawFormData.get("country"),
//       url: rawFormData.get("url"),
//     };

// refactor our formValues

// const { rollercoasterName, height, country, url } = {
//   rollercoasterName: rawFormData.get("rollercoasterName"),
//   height: rawFormData.get("height"),
//   country: rawFormData.get("country"),
//   url: rawFormData.get("url"),
// };
// const formValues = Object.fromEntries(rawFormData);
// const { rollercoasterName, height, country, url } = Object.fromEntries(rawFormData);

//insert formValues in the database
//     db.query(
//       `INSERT INTO rollercoasters (name, height, country, url) VALUES ($1, $2, $3, $4)`,
//       [
//         formValues.rollercoasterName,
//         formValues.height,
//         formValues.country,
//         formValues.url,
//       ],
//     );
//revalidate the data in rollercoasters
//     revalidatePath("/rollercoasters");
//extra UX touch: redirect the user to the rollercoasters page
//     redirect("/rollercoasters");
//   }

//   return (
//     <>
//       <h1>New Rollercoaster Form</h1>
//       <form action={handleSubmit}>
//         <label htmlFor="rollercoasterName">Rollercoaster Name: </label>
//         <input type="text" name="rollercoasterName" maxLength={255} required />
//         <label htmlFor="height">Height (m): </label>
//         <input type="number" name="height" min={0} required />
//         <label htmlFor="country">Country: </label>
//         <input type="text" name="country" maxLength={255} required />
//         <label htmlFor="url">Image link: </label>
//         <input
//           type="text"
//           name="url"
//           required
//           placeholder="copy and paste a url"
//         />
//         <button className="bg-amber-600">Submit</button>
//       </form>
//     </>
//   );
// }
