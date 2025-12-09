

export async function fetchPosts() {
    
    try {
        const res= await fetch('https://jsonplaceholder.typicode.com/posts')
        const data= await res.json();
        return data;
    } catch (error) {
        console.error(error);
    }
}
export async function fetchComments() {
    
    try {
        const res= await fetch('https://jsonplaceholder.typicode.com/comments')
        const data= await res.json();
        return data;
    } catch (error) {
        console.error(error);
    }
}

export async function fetchAlbums() {
    
    try {
        const res= await fetch('https://jsonplaceholder.typicode.com/albums')
        const data= await res.json();
        return data;
    } catch (error) {
        console.error(error);
    }
}