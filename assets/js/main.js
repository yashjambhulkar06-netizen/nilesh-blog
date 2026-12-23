document.addEventListener("DOMContentLoaded", async () => {

    console.log("Nilesh Blog loaded successfully.");

    try {
        const { data, error } = await window.supabaseClient
            .from("articles")
            .select("id")
            .limit(1);

        if (error) {
            console.error("Supabase connection failed:", error.message);
            return;
        }

        console.log("Supabase connected successfully!");
        console.log("Articles table is accessible.");

    } catch (error) {
        console.error("Connection error:", error);
    }

});