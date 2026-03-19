import { useState } from 'react';
import './App.css';
function App({ ToPage1 }) {
  const back = "<=";
  const [input, setInput] = useState("");
   const [response, setResponse] = useState("");
   const [loading, setLoading] = useState(false);
 
   const movies = [
     { "id": 1, "title": "Echoes of Tomorrow", "genre": "Science Fiction", "short_plot_summary": "A scientist discovers messages from the future." },
     { "id": 2, "title": "Midnight in Verona", "genre": "Romance", "short_plot_summary": "Two travelers fall in love in Verona." },
     { "id": 3, "title": "Crimson Heist", "genre": "Action", "short_plot_summary": "A crew steals a gem from a museum." },
    { "id": 4,"title": "Baahubali: The Beginning", "industry": "Telugu", "release_year": 2015, "theme": "Epic Action / Fantasy", "rating": 8.0, "hero": "Prabhas", "heroine": "Tamannaah Bhatia" },
    { "id": 5,"title": "Jersey", "industry": "Telugu", "release_year": 2019, "theme": "Sports Drama", "rating": 8.5, "hero": "Nani", "heroine": "Shraddha Srinath" },
    { "id": 6,"title": "Vikram", "industry": "Tamil", "release_year": 2022, "theme": "Action Thriller", "rating": 8.3, "hero": "Kamal Haasan", "heroine": "Gayathrie Shankar" },
    { "id": 7,"title": "96", "industry": "Tamil", "release_year": 2018, "theme": "Romantic Drama", "rating": 8.5, "hero": "Vijay Sethupathi", "heroine": "Trisha Krishnan" },
    { "id": 8,"title": "Inception", "industry": "Hollywood", "release_year": 2010, "theme": "Sci-Fi Thriller", "rating": 8.8, "hero": "Leonardo DiCaprio", "heroine": "Marion Cotillard" },
    { "id": 9,"title": "Interstellar", "industry": "Hollywood", "release_year": 2014, "theme": "Sci-Fi / Space Drama", "rating": 8.7, "hero": "Matthew McConaughey", "heroine": "Anne Hathaway" },
    { "id": 10,"title": "Dangal", "industry": "Bollywood", "release_year": 2016, "theme": "Sports Biographical Drama", "rating": 8.4, "hero": "Aamir Khan", "heroine": "Fatima Sana Shaikh" },
    { "id": 11,"title": "3 Idiots", "industry": "Bollywood", "release_year": 2009, "theme": "Comedy Drama / Education", "rating": 8.4, "hero": "Aamir Khan", "heroine": "Kareena Kapoor" },
    { "id": 12,"title": "Drishyam", "industry": "Malayalam", "release_year": 2013, "theme": "Crime Thriller", "rating": 8.3, "hero": "Mohanlal", "heroine": "Meena" },
    { "id": 13,"title": "Premam", "industry": "Malayalam", "release_year": 2015, "theme": "Romantic Drama", "rating": 8.3, "hero": "Nivin Pauly", "heroine": "Sai Pallavi" },
    { "id": 14,"title": "Titanic","industry": "Hollywood", "release_year": 1997, "rating": 7.9, "hero": "Leonardo DiCaprio", "heroine": "Kate Winslet" },
    { "id": 15,"title": "Avatar","industry": "Hollywood", "release_year": 2009, "rating": 7.8, "hero": "Sam Worthington", "heroine": "Zoe Saldana" },
    { "id": 16,"title": "The Dark Knight","industry": "Hollywood", "release_year": 2008, "rating": 9.0, "hero": "Christian Bale", "heroine": "Maggie Gyllenhaal" },
    { "id": 17,"title": "Spider-Man","industry": "Hollywood", "release_year": 2002, "rating": 7.4, "hero": "Tobey Maguire", "heroine": "Kirsten Dunst" }
  
    ];
 
   const callGeminiAPI = async () => {
    setIndustry("");
     if (!input) return;
     setLoading(true);
     setResponse("");
 
     // YOUR API KEY
    
 const apikey = import.meta.env.VITE_API_KEY; 
     // THE CORRECT FULL URL with the model and key parameter
     const TARGET_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apikey}`;
     
     // THE PROXY to bypass CORS issues during local development
     const PROXY = "https://corsproxy.io/?";
 
     try {
       const res = await fetch(PROXY + encodeURIComponent(TARGET_URL), {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({
           contents: [{
             parts: [{
               text: `Context: You are a movie assistant. Database: ${JSON.stringify(movies)}. Question: ${input}`
             }]
           }]
         }),
       });
 
       if (!res.ok) {
         const errorData = await res.json();
         throw new Error(errorData.error?.message || `Status: ${res.status}`);
       }
 
       const data = await res.json();
 
       // Deeply nested data path for Gemini responses
       if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
         setResponse(data.candidates[0].content.parts[0].text);
       } else {
         setResponse("AI responded but no text was found.");
       }
 
     } catch (error) {
       console.error("API Error:", error);
       setResponse(`Error: ${error.message}`);
     } finally {
       setLoading(false);
     }
   };
 
  const [industry,setIndustry]=useState("");
  const [ques,setQues]=useState("");
 
 
  // Triggered when Submit button is clicked
 
const [resultsList,setResultsList]=useState("");

  return (
    <div  className='container' >
      <div className='first_line'>
      <button className='backSymbol' onClick={ToPage1}><strong>{back}</strong></button>
    <div className='head'><strong>Stream-Flex</strong></div>
      <div className="search-section">
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input 
          style={{ flex: 1, padding: '12px', borderRadius: '4px', border: '1px solid #ccc' }}
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="e.g., Which movie is a Romance?" 
        />
        <button 
          onClick={callGeminiAPI} 
          disabled={loading} 
          style={{ padding: '10px 20px', cursor: 'pointer', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          {loading ? "Thinking..." : "Ask AI"}
        </button>
      </div>
       </div>
       
      </div>

      <div className='lang'>
        <button className='btnlang' onClick={ () => {setIndustry("Telugu");setResponse(""); }}>TELUGU</button>
        <button className='btnlang' onClick={ () => {setIndustry("Tamil");setResponse(""); }}>TAMIL</button>
        <button className='btnlang' onClick={ () => {setIndustry("Malayalam");setResponse(""); }}>MALAYALAM</button>
        <button className='btnlang' onClick={ () => {setIndustry("Bollywood");setResponse(""); }}>BOLLYWOOD</button>
        <button className='btnlang' onClick={ () => {setIndustry("Hollywood");setResponse("");}}>HOLLYWOOD</button>
      </div>

      <div className="results">
        <h3>Results for :  {industry}</h3>
        <h4>{resultsList}</h4>
        <ul  className='req_list'>
         
           {movies.map((req, index) => (
            // Use == for flexible string/number comparison
            req.industry == industry ? (
              <li key={index} style={{ marginBottom: '10px', textAlign: 'left' }}>
                <strong>Title:</strong> {req.title} <br />
                <strong>Industry:</strong> {req.industry} <br />
                <strong>Hero:</strong> {req.hero} <br />
                <strong>Heroine:</strong> {req.heroine} <br />
                <strong>Year:</strong> {req.release_year} <br />
                <strong>Rating:</strong> {req.rating}
              </li>
            ) : null
          ))}
        </ul>
        {response && (
        <div style={{ padding: '20px', background: '#f9f9f9', borderRadius: '8px', borderLeft: '5px solid #007bff', lineHeight: '1.5' }}>
          <strong>AI Response:</strong>
          <p style={{ whiteSpace: 'pre-wrap' }}>{response}</p>
        </div>
      )}
      </div>
      
    </div>
  );
}

export default App;