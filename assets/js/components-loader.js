async function loadComponent(elementId, filePath, callback) {
    try {
        const response = await fetch(filePath); 
        if (response.ok) {
            const htmlContent = await response.text();
            document.getElementById(elementId).innerHTML = htmlContent;
            // RUN callback AFTER component loads
            if (callback) callback();
       
        } 
    }
    catch (error) {
        console.error(`Error loading component from ${filePath}:`, error);
    }   
}

document.addEventListener("DOMContentLoaded", function() {
    loadComponent("header", "/components/header.html");
    loadComponent("hero","/components/hero.html");
    loadComponent("welcome","/components/welcome.html");
    loadComponent("featured","/components/featured.html");
    loadComponent("explore","/components/explore.html");
    loadComponent("latest","/components/latest.html");
    loadComponent("news","/components/news.html");
    loadComponent("help","/components/help.html");
    loadComponent("logos","/components/logos.html");
    loadComponent("footer","/components/footer.html");
   
    
})
