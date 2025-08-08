document.addEventListener('DOMContentLoaded', () => {

const albumData = [
{ title: "Yeezus", artist: "Kanye West", image: "https://upload.wikimedia.org/wikipedia/en/0/03/Yeezus_album_cover.png", spotifyEmbedUrl: "https://open.spotify.com/embed/album/7D2NdGvBHIavgLhmcwhluK?utm_source=generator", backstory: `In 2013, Kanye West called upon Rubin to help complete Yeezus with just weeks before the deadline. West had created nearly three and a half hours of music across 16 tracks, but couldn't achieve the "edgy and minimal and hard" sound he was seeking.

Rubin's solution was radical: strip everything down to its essence. Working 15-hour days for 16 straight days, the duo reduced the album to just 10 songs totaling 40 minutes—less than 20 percent of the original material. "Kanye was like, 'That's what I came here today to hear! It could be 10 songs!'" Rubin recalled. The minimalist approach created one of West's most critically acclaimed albums, with Kanye noting, "Well, I didn't reduce it. Rick Rubin reduced it. He's a reducer, not a producer".` }, 
{ title: "Licensed to Ill", artist: "Beastie Boys", image: "https://upload.wikimedia.org/wikipedia/en/6/67/Beastie_Boys_-_Licensed_to_Ill.png", spotifyEmbedUrl: "https://open.spotify.com/embed/album/11oR0ZuqB3ucZwb5TGbZxb?utm_source=generator", backstory: `One of Rubin's most significant early achievements was producing the Beastie Boys' Licensed to Ill in 1986. The album became the first rap record to reach number one on the Billboard 200 chart.

Working from his dorm room, Rubin created a groundbreaking fusion of hip-hop and rock that featured over 30 samples across its 13 tracks. The collaboration wasn't without its tensions. The Beastie Boys were initially skeptical of working with Rubin, and the album's original title was actually intended to be offensive before Columbia Records intervened. Despite these challenges, Licensed to Ill became a cultural phenomenon, though creative differences would lead the Beastie Boys to leave Def Jam after this single album.` }, 
{ title: "Blood Sugar Sex Magik", artist: "Red Hot Chili Peppers", image: "https://upload.wikimedia.org/wikipedia/en/5/5e/RHCP-BSSM.jpg", spotifyEmbedUrl: "https://open.spotify.com/embed/album/30Perjew8HyGkdSmqguYyg?utm_source=generator", backstory: `In 1991, Rubin produced what many consider his masterpiece: the Red Hot Chili Peppers' Blood Sugar Sex Magik. The album marked a dramatic departure from the band's previous work and launched them to international stardom. Initially reluctant to work with a producer known for "negative bands like Slayer and Danzig," the Chili Peppers were won over by Rubin's vision.

The album was recorded at "The Mansion," Rubin's ten-bedroom house on Laurel Canyon Boulevard in Los Angeles. The stripped-down recording environment allowed the band to capture a more organic sound, and Rubin encouraged them to experiment freely. Tracks like "Give It Away" showcased their bombastic energy, while "Under the Bridge" revealed a more vulnerable side that came from Rubin encouraging Kiedis to turn a personal poem into a song.` }, 
{ title: "American Recordings", artist: "Johnny Cash", image: "https://upload.wikimedia.org/wikipedia/en/c/c3/JohnnyCashAmericanRecordings.jpg", spotifyEmbedUrl: "https://open.spotify.com/embed/album/19rYWxZfMdEOxTDODFjLyb?utm_source=generator", backstory: `Perhaps no collaboration better exemplifies Rubin's ability to revitalize careers than his work with Johnny Cash. After seeing Cash perform in 1992, Rubin approached the country legend who had been dropped by his longtime label and was considering retirement.

Cash was initially skeptical about working with a producer known primarily for rap and heavy metal, but Rubin's promise of complete creative control won him over. The collaboration resulted in the American Recordings series, six albums that completely revitalized Cash's career. The recording process was deliberately minimalist, with most of the first album recorded with just Cash and his guitar in Rubin's living room. This stripped-down approach returned Cash to his roots and allowed his storytelling and distinctive voice to take center stage.` }, 
{ title: "Reign in Blood", artist: "Slayer", image: "https://upload.wikimedia.org/wikipedia/en/8/8e/Reign_in_blood.jpg", spotifyEmbedUrl: "https://open.spotify.com/embed/album/3V3XXF9jna4BvTVAumDbYK?utm_source=generator", backstory: `Rubin's 1986 production of Slayer's Reign in Blood demonstrated his ability to work across genres and established him as a significant force in heavy metal. Despite having no previous experience producing metal, Rubin approached the project with a clear vision that would revolutionize the genre's sound.... His key innovation was eliminating the reverb-heavy production that was standard in metal at the time. "I had a theory," Rubin explained, noting that when fast music used big, reverb-heavy sounds, "the whole thing gets blurry, and you can't really hear it." Instead, he created a dry, immediate sound that was "heavy as granite" and allowed the band's incredible speed and precision to come through clearly.` }, 
{ title: "Death Magnetic", artist: "Metallica", image: "https://upload.wikimedia.org/wikipedia/en/5/53/Metallica_-_Death_Magnetic_cover.jpg", spotifyEmbedUrl: "https://open.spotify.com/embed/album/3bK58rVcWBh3V3vxMLzi0V?utm_source=generator", backstory: `In 2008, Rubin took on one of his biggest challenges: producing Metallica's Death Magnetic. The collaboration came after Metallica's controversial 2003 album St. Anger had divided fans, and the band was looking to return to their thrash metal roots.

Rubin's approach was characteristically minimalist and focused on capturing the essence of what made Metallica great. He encouraged the band to write complete songs before entering the studio, a departure from their usual practice of developing material during recording. The resulting album was widely praised as a return to form, featuring the complex compositions and extended guitar solos that had made the band famous.` }, 
{ title: "Toxicity", artist: "System of a Down", image: "https://upload.wikimedia.org/wikipedia/en/6/64/SystemofaDownToxicityalbumcover.jpg", spotifyEmbedUrl: "https://open.spotify.com/embed/album/6jWde94ln40epKIQCd8XUh?utm_source=generator", backstory: `Rubin's production of System of a Down's Toxicity in 2001 showcased his ability to work with highly experimental artists. The album, recorded at Cello Studios in Hollywood, expanded on the band's unique blend of metal, Armenian folk influences, and political commentary.

The recording process involved over 30 songs being written and recorded, with the band ultimately narrowing the selection down to 14 tracks for the final album. Rubin's role was to help the band focus their experimental tendencies while maintaining their distinctive sound. The album's release coincided tragically with 9/11, adding an unexpected political dimension to its reception.` }, 
{ title: "21", artist: "Adele", image: "https://upload.wikimedia.org/wikipedia/en/1/1b/Adele_-_21.png", spotifyEmbedUrl: "https://open.spotify.com/embed/album/5duyQokC4FMcWPYTV9Gpf9?utm_source=generator", backstory: `Rubin's work on five tracks of Adele's 21 demonstrated his continued relevance in contemporary music. The collaboration came about after Rubin attended many of Adele's shows and approached her after a Hollywood Bowl performance.

Working in Malibu, Rubin pushed Adele out of her comfort zone, insisting on live instrumentation and banning digital effects. The recording sessions were intense, with Rubin isolating Adele in the studio and encouraging spontaneity over restraint. He assembled a team of musicians including drummer Chris Dave and bassist Pino Palladino to create live arrangements that captured the emotional power of Adele's performances.` }, 
{ title: "The Black Album", artist: "Jay-Z", image: "https://upload.wikimedia.org/Wikipedia/en/0/0e/Jay-Z_-_The_Black_Album.png", spotifyEmbedUrl: "https://open.spotify.com/embed/album/4FWvo9oS4gRgHtAwDwUjiO?utm_source=generator", backstory: `After 15 years away from hip-hop production, Rubin returned to the genre with Jay-Z's "99 Problems" from The Black Album in 2003. The track marked a significant moment for both artists—Jay-Z's supposed retirement album and Rubin's return to his roots.... Rubin created a stripped-down, guitar-driven beat that harked back to his 1980s Def Jam work, using classic samples from Billy Squier's "The Big Beat," Mountain's "Long Red," and Wilson Pickett's "Get Me Back On Time." The collaboration was notable for Rubin's hands-on approach, even suggesting the song's memorable a cappella opening.` }, 
{ title: "About", artist: "This Project", isAboutSlide: true, backstory: `This site is a personal archive dedicated to the legendary producer Rick Rubin. Curated by a fan, it showcases the vast range of albums he's produced—across genres, decades, and iconic artists. From hip-hop to metal to country, explore Rubin's sonic legacy through a carefully compiled collection that celebrates his minimalist magic and lasting influence on modern music.` } 
]; 

const makingOfData = [ 
{ title: "Why Rick Rubin?", artist: "Why Albums?", isMakingOf: true, content: `I chose to focus on albums—and specifically Rick Rubin's albums— because they represent something deeply personal to me. Among all the greats, I relate to Rick the most. In a world where many are technically more skilled, Rick stands at the top—not because of his knowledge of music theory, instruments, or machines (which he famously lacks), but because of something far more powerful: his ability to bring out the best in people.

Rick Rubin is a master of taste. He listens deeply, feels honestly, and creates space for greatness to emerge. That resonates with me, especially as someone who often feels like the least "technical" in the room. Music is a big part of who I am, and this site is my small tribute to a walking legend—someone who proves that vision, intuition, and heart can be just as valuable as technical skill.` }, 
{ title: "Aesthetic Direction", artist: "", isMakingOf: true, images: [ "https://i.postimg.cc/Jz5zw9M7/temp-Imagenb-Ho4q.avif"], content: `Inspired by Rick Rubin's philosophy of reduction, the entire design follows a minimalist approach. No clutter. No excess. Just space, intention, and clarity—similar to the feel of his book The Creative Act and his stripped-down studio style. The visual identity mirrors what Rick does best: removing everything that's not essential.` }, 
{ title: "Ideation", artist: "", isMakingOf: true, images: [ "https://i.postimg.cc/CM20Ww8s/temp-Image1mbe-Yg.avif" ], content: `When I started this project, I explored a lot of directions—analog tape visuals, vintage disk players, even sculptural art pieces. I wanted to build something that truly honored Rick Rubin's legendary status. Each idea felt exciting, but none of them quite captured him.

Then it clicked: Rick's entire philosophy is about reduction. About removing the noise until only the essential remains. That insight changed everything. After countless ideas, I chose the one that felt the most Rick Rubin—this minimalist website. Quiet. Clear. Focused. I hope it does him justice. And I hope you enjoy it.` } 
]; 

const albumContainer = document.getElementById('album-container'); 
const titleWindow = document.getElementById('titleWindow'); 
const titleReel = document.getElementById('titleReel'); 
const icon = document.getElementById('fixedIcon'); 
const backstoryEl = document.getElementById('fixedBackstory'); 
const welcomePage = document.getElementById('welcome-page'); 
const welcomeCircle = document.getElementById('welcomeCircle'); 
const mainApp = document.getElementById('main-app'); 
let currentBackstory = ''; 
let currentView = 'albums'; 
let observer; 
let backstoryVisible = false;

function buildTitleReel(data) { 
    titleReel.innerHTML = data.map(item => `<div class="reel-item">${item.title}</div>`).join(''); 
}

function buildContent(data) {
    albumContainer.innerHTML = data.map((item, index) => {
        if (item.isAboutSlide) {
            return `
                <section class="album-slide">
                    <div class="about-section">
                        <button class="switch-view-btn" onclick="switchToMakingOf()">View Making Of</button>
                    </div>
                </section>
            `;
        } else if (item.isMakingOf) {
            return `
                <section class="album-slide">
                    <div class="making-of-section-wrapper">
                        <h2>${item.title}</h2>
                        <div class="making-of-slide-content">
                            ${item.images ? `
                                <div class="making-of-images">
                                    ${item.images.map(img => `<img src="${img}" alt="Making of image" />`).join('')}
                                </div>
                            ` : ''}
                        </div>
                        ${item.title === "Ideation" ? '<button class="switch-view-btn" onclick="switchToAlbums()">Back to Albums</button>' : ''}
                    </div>
                </section>
            `;
        } else {
            return `
                <section class="album-slide" data-index="${index}">
                    <div class="right-column-content">
                        <div class="album-art-container">
                            <img src="${item.image}" alt="${item.title} album cover" class="album-art">
                        </div>
                        <iframe src="${item.spotifyEmbedUrl}" 
                                width="100%" 
                                height="352" 
                                frameborder="0" 
                                allowtransparency="true" 
                                allow="encrypted-media"
                                class="spotify-embed">
                        </iframe>
                    </div>
                </section>
            `;
        }
    }).join('');
}

function updateBackstory(index) {
    const currentData = currentView === 'albums' ? albumData : makingOfData;
    const newBackstory = currentData[index]?.backstory || currentData[index]?.content || '';
    
    if (newBackstory !== currentBackstory) {
        currentBackstory = newBackstory;
        backstoryEl.textContent = newBackstory;
    }
}

function updateTitleReel(index) {
    const transform = `translateY(-${index * 2.5}rem)`;
    titleReel.style.transform = transform;
}

function toggleBackstory() {
    backstoryVisible = !backstoryVisible;
    if (backstoryVisible) {
        backstoryEl.classList.add('visible');
    } else {
        backstoryEl.classList.remove('visible');
    }
}

function switchToMakingOf() {
    currentView = 'makingOf';
    albumContainer.classList.add('fading');
    
    setTimeout(() => {
        buildContent(makingOfData);
        buildTitleReel(makingOfData);
        albumContainer.scrollTop = 0;
        updateBackstory(0);
        updateTitleReel(0);
        albumContainer.classList.remove('fading');
    }, 250);
}

function switchToAlbums() {
    currentView = 'albums';
    albumContainer.classList.add('fading');
    
    setTimeout(() => {
        buildContent(albumData);
        buildTitleReel(albumData);
        albumContainer.scrollTop = 0;
        updateBackstory(0);
        updateTitleReel(0);
        albumContainer.classList.remove('fading');
    }, 250);
}

function handleScroll() {
    const slides = document.querySelectorAll('.album-slide');
    let currentIndex = 0;
    
    slides.forEach((slide, index) => {
        const rect = slide.getBoundingClientRect();
        const slideCenter = rect.top + rect.height / 2;
        const windowCenter = window.innerHeight / 2;
        
        if (Math.abs(slideCenter - windowCenter) < rect.height / 2) {
            currentIndex = index;
        }
    });
    
    updateBackstory(currentIndex);
    updateTitleReel(currentIndex);
}

function initializeScrollObserver() {
    if (observer) {
        observer.disconnect();
    }
    
    observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index = parseInt(entry.target.dataset.index) || 0;
                updateBackstory(index);
                updateTitleReel(index);
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px'
    });
    
    document.querySelectorAll('.album-slide[data-index]').forEach(slide => {
        observer.observe(slide);
    });
}

function morphWelcomeToIcon() {
    // Get positions
    const welcomeRect = welcomeCircle.getBoundingClientRect();
    const iconRect = icon.getBoundingClientRect();
    
    // Create a temporary morphing circle
    const morphCircle = document.createElement('div');
    morphCircle.className = 'morph-circle';
    morphCircle.innerHTML = '<div class="morph-dot"></div>';
    
    // Position it exactly over the welcome circle
    morphCircle.style.cssText = `
        position: fixed;
        width: 150px;
        height: 150px;
        border: 3px solid #000;
        border-radius: 50%;
        background: #fff;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 300;
        left: ${welcomeRect.left}px;
        top: ${welcomeRect.top}px;
        transition: all 1.8s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    
    const morphDot = morphCircle.querySelector('.morph-dot');
    morphDot.style.cssText = `
        width: 30px;
        height: 30px;
        background: #000;
        border-radius: 50%;
        transition: all 1.8s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    
    document.body.appendChild(morphCircle);
    
    // Hide welcome page immediately
    welcomePage.style.opacity = '0';
    welcomePage.style.visibility = 'hidden';
    
    // Show main app immediately and start morphing
    setTimeout(() => {
        welcomePage.classList.add('hidden');
        mainApp.classList.add('visible');
        
        // Start morphing immediately
        morphCircle.style.width = '30px';
        morphCircle.style.height = '30px';
        morphCircle.style.border = '2px solid #000';
        morphCircle.style.left = (iconRect.left + iconRect.width/2 - 15) + 'px';
        morphCircle.style.top = (iconRect.top + iconRect.height/2 - 15) + 'px';
        
        // Morph dot
        morphDot.style.width = '6px';
        morphDot.style.height = '6px';
    }, 50);
    
    // Show the real icon and clean up
    setTimeout(() => {
        icon.style.opacity = '1';
        morphCircle.remove();
    }, 1900);
}

function initializeApp() {
    buildContent(albumData);
    buildTitleReel(albumData);
    updateBackstory(0);
    initializeScrollObserver();
    
    // Event listeners
    albumContainer.addEventListener('scroll', handleScroll);
    icon.addEventListener('click', toggleBackstory);
    titleWindow.addEventListener('click', toggleBackstory);
    
    // Handle welcome page transition with morphing
    welcomeCircle.addEventListener('click', morphWelcomeToIcon);
}

// Make functions global for button onclick
window.switchToMakingOf = switchToMakingOf;
window.switchToAlbums = switchToAlbums;

// Initialize the app
initializeApp();

});