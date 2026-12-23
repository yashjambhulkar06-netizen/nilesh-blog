document.addEventListener("DOMContentLoaded", async () => {

    console.log("Nilesh Blog loaded successfully.");

    const supabase = window.supabaseClient;

    if (!supabase) {
        console.error("Supabase client not initialized.");
        return;
    }

    // Test database connection
    const { error: connectionError } = await supabase
        .from("articles")
        .select("id")
        .limit(1);

    if (connectionError) {
        console.error("Supabase connection failed:", connectionError.message);
        return;
    }

    console.log("Supabase connected successfully!");

    // Load articles only on the Articles page
    if (document.body.id === "page-articles") {
    await loadArticles(supabase);
}

if (document.body.id === "page-article") {
    await loadSingleArticle(supabase);
}

});

async function loadArticles(supabase) {

    const articlesList = document.getElementById("articles-list");
    const articleCount = document.getElementById("article-count");

    const { data: articles, error } = await supabase
        .from("articles")
        .select("id, title, slug, excerpt, category, created_at")
        .eq("published", true)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Unable to load articles:", error.message);

        articlesList.textContent = "Unable to load articles. Please try again later.";
        return;
    }

    articlesList.replaceChildren();

    articleCount.textContent =
        `${articles.length} ${articles.length === 1 ? "article" : "articles"}`;

    if (articles.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.id = "empty-articles";
        emptyMessage.textContent =
            "No articles published yet. New writing will appear here.";

        articlesList.appendChild(emptyMessage);
        return;
    }

    articles.forEach(article => {

        const articleCard = document.createElement("article");
        articleCard.className = "article-card";

        const category = document.createElement("p");
        category.className = "article-card-category";
        category.textContent = article.category || "GENERAL";

        const title = document.createElement("h3");

        const link = document.createElement("a");
        link.textContent = article.title;
        link.href = `article.html?slug=${encodeURIComponent(article.slug)}`;

        title.appendChild(link);

        const excerpt = document.createElement("p");
        excerpt.className = "article-card-excerpt";
        excerpt.textContent = article.excerpt || "";

        const date = document.createElement("p");
        date.className = "article-card-date";

        date.textContent = new Date(article.created_at)
            .toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });

        articleCard.append(category, title, excerpt, date);

        articlesList.appendChild(articleCard);

    });

}
document.addEventListener("DOMContentLoaded", async () => {

    console.log("Nilesh Blog loaded successfully.");

    const supabase = window.supabaseClient;

    if (!supabase) {
        console.error("Supabase client not initialized.");
        return;
    }

    // Test database connection
    const { error: connectionError } = await supabase
        .from("articles")
        .select("id")
        .limit(1);

    if (connectionError) {
        console.error("Supabase connection failed:", connectionError.message);
        return;
    }

    console.log("Supabase connected successfully!");

    // Load articles only on the Articles page
    if (document.body.id === "page-articles") {
        await loadArticles(supabase);
    }

});

async function loadArticles(supabase) {

    const articlesList = document.getElementById("articles-list");
    const articleCount = document.getElementById("article-count");

    const { data: articles, error } = await supabase
        .from("articles")
        .select("id, title, slug, excerpt, category, created_at")
        .eq("published", true)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("Unable to load articles:", error.message);

        articlesList.textContent = "Unable to load articles. Please try again later.";
        return;
    }

    articlesList.replaceChildren();

    articleCount.textContent =
        `${articles.length} ${articles.length === 1 ? "article" : "articles"}`;

    if (articles.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.id = "empty-articles";
        emptyMessage.textContent =
            "No articles published yet. New writing will appear here.";

        articlesList.appendChild(emptyMessage);
        return;
    }

    articles.forEach(article => {

        const articleCard = document.createElement("article");
        articleCard.className = "article-card";

        const category = document.createElement("p");
        category.className = "article-card-category";
        category.textContent = article.category || "GENERAL";

        const title = document.createElement("h3");

        const link = document.createElement("a");
        link.textContent = article.title;
        link.href = `article.html?slug=${encodeURIComponent(article.slug)}`;

        title.appendChild(link);

        const excerpt = document.createElement("p");
        excerpt.className = "article-card-excerpt";
        excerpt.textContent = article.excerpt || "";

        const date = document.createElement("p");
        date.className = "article-card-date";

        date.textContent = new Date(article.created_at)
            .toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric"
            });

        articleCard.append(category, title, excerpt, date);

        articlesList.appendChild(articleCard);

    });

}



async function loadSingleArticle(supabase) {

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");

    const title = document.getElementById("article-title");
    const category = document.getElementById("article-category");
    const subtitle = document.getElementById("article-subtitle");
    const date = document.getElementById("article-date");
    const readingTime = document.getElementById("article-reading-time");
    const body = document.getElementById("article-body");
    const errorMessage = document.getElementById("article-loading-error");

    if (!slug) {
        title.textContent = "Article not found";
        errorMessage.hidden = false;
        return;
    }

    const { data: article, error } = await supabase
        .from("articles")
        .select("title, slug, excerpt, content, category, created_at")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();

    if (error || !article) {
        title.textContent = "Article not found";
        errorMessage.hidden = false;
        return;
    }

    document.title = `${article.title} | Nilesh Blog`;

    title.textContent = article.title;
    category.textContent = article.category || "GENERAL";
    subtitle.textContent = article.excerpt || "";

    date.textContent = new Date(article.created_at)
        .toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    const words = article.content.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));

    readingTime.textContent = `${minutes} min read`;

    // Render article content safely.
    // Each paragraph is separated by a blank line.
    body.replaceChildren();

    article.content.split(/\n\s*\n/).forEach(paragraph => {

        const text = paragraph.trim();

        if (!text) return;

        const p = document.createElement("p");
        p.textContent = text;

        body.appendChild(p);

    });

}