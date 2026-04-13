import fs from "fs"

// Load the original data
const rawData = fs.readFileSync("./data.json", "utf-8")
const oldPosts = JSON.parse(rawData)

// Map through and update the fields
const newPosts = oldPosts.map(post => {
    // Generate a random 6-char suffix for the slug
    const suffix = Math.random().toString(36).substring(2, 8)

    return {
        ...post,
        slug: `${post.slug}-${suffix}`,
        published: true
    }
})

// Write the new file to your project root
try {
  fs.writeFileSync('./newData.json', JSON.stringify(newPosts, null, 2), 'utf-8');
  console.log('Successfully created newData.json with 8 updated posts!');
} catch (err) {
  console.error('Error writing the file:', err);
}