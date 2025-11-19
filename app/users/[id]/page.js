import UserCard from "@/components/UserCard";
import styles from "./page.module.css"
import PostCard from "@/components/PostCard";
import DeleteUserButton from "@/components/DeletePostButton";
import Link from "next/link";

export default  async function UserDetail({params}){
        const { id } = await params;
        
        //  Fetch user  //
        const userUrl = `${process.env.NEXT_PUBLIC_FB_DB_URL}/users/${id}.json`;
        const userRes = await fetch(userUrl);
        const user = await userRes.json();

        //  Fetch posts belonging to this user //
        const postsUrl = `${process.env.NEXT_PUBLIC_FB_DB_URL}/posts.json?orderBy="uid"&equalTo="${id}"`;
        const postsRes = await fetch(postsUrl);
        const postsObj = await postsRes.json();

        const posts = postsObj
            ? Object.keys(postsObj).map(key => ({
                id: key,
                ...postsObj[key],
            }))
            : [];

        //  Delete user Server Action  //
        async function deleteUser() {
            "use server";
            await fetch(userUrl, { method: "DELETE" });
            redirect("/users");
        }

        async function updateUser(formData) {
            "use server";
            const name = formData.get("name");
            const title = formData.get("title");

            await fetch(userUrl, {
            method: "PATCH",
            body: JSON.stringify({ name, title }),
            });
        }

    return(
        <div className={styles.container}>
        <main className={styles.UserPage}>
            <UserCard user={user} />

            <div className="btns">
                  <Link href={`/posts/${id}/update`}>
            <button className={styles.btnUpdate}>Update user</button>
                    </Link>
                <DeleteUserButton deleteAction={deleteUser} />
            </div>

            <h2 className={styles.heading}>Posts by {user.name}</h2>
            <section className={styles.grid}>
            {posts.length > 0 ? (
            posts.map(post => <PostCard key={post.id} post={post} />)
            ) : (
            <p>No posts yet.</p>
            )}
        </section>
        </main>
        </div>
    );
};