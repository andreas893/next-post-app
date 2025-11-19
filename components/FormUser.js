// Client Component - needed for useState to manage image preview
"use client"; // Mark as client component

import Image from "next/image";
import { useState } from "react";
import styles from "./FormUser.module.css";

export default function FormUser({ action, user }) {
  // Local state for image preview
  const [image, setImage] = useState(user?.image);

  return (
    // Form uses Server Action passed as prop
    <form action={action} className={styles.formUser}>
      <label htmlFor="caption">Name</label>
      <input
        id="name"
        name="name"
        type="text"
        aria-label="name"
        placeholder="Write your name..."
        defaultValue={user?.name}
      />
       <label htmlFor="caption">Title</label>
      <input
        id="title"
        name="title"
        type="text"
        aria-label="title"
        placeholder="Write your title..."
        defaultValue={user?.title}
      />
       <label htmlFor="caption">Email</label>
      <input
        id="mail"
        name="mail"
        type="text"
        aria-label="mail"
        placeholder="Write your email..."
        defaultValue={user?.mail}
      />
      <label htmlFor="image">Image</label>
      <input
        type="url"
        name="image"
        id="image"
        defaultValue={user?.image}
        aria-label="image"
        placeholder="Paste an image URL"
        onChange={event => setImage(event.target.value)}
      />
      <label htmlFor="image-preview"></label>
      {/* Live image preview */}
      <Image
        id="image-preview"
        className={styles.imagePreview}
        src={image ? image : "https://placehold.co/600x400.webp?text=Paste+image+URL"}
        width={600}
        height={400}
        alt={user?.name || "Image preview"}
      />
      <div className={styles.btns}>
        <button>{user?.name ? "Update" : "Create"}</button>
      </div>
    </form>
  );
}
