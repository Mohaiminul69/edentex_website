/**
 * Site photos are hosted on Cloudinary (cloud "jc7nfqom", folder ETG in the Media Library).
 * The folder is only for organising: the public ID, which the URL uses, is just the file name.
 *
 * To add a photo: upload it to the ETG folder, then use cloudinary("<file name without extension>").
 * next/image resizes and converts it for each screen; Cloudinary only serves the original.
 */
const CLOUD = "jc7nfqom"

export const cloudinary = (publicId: string) => `https://res.cloudinary.com/${CLOUD}/image/upload/${publicId}`
