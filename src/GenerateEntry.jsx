import './GenerateEntry.css';
import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import Navbar from "./Navbar.jsx";
import {SaveShow} from "./CRUD.jsx";
import PopUpAction from "./PopUp.jsx";


function GenerateEntry(){
    const navigate = useNavigate();

    const [seriesName, setSeriesName] = useState("");
    const [episode, setEpisode] = useState("");
    const [seasonNumber, setSeasonNumber] = useState(0);
    const [epInSeason, setEpInSeason] = useState(0);
    const [streaming, setStreaming] = useState("");
    const [numberEpisodeWatched, setNumberEpisodeWatched] = useState(0);
    const [watched, setWatched] = useState(false);

    const [displayPopUp, setDisplayPopUp] = useState(false);
    const [isSuccess, setIsSuccess] = useState(true);

    const[message, setMessage] = useState("");
    const invalidExpression = numberEpisodeWatched > epInSeason;

    async function generate (event) {
        event.preventDefault();

        const series = {
            show_name: seriesName,
            episode_name: episode,
            season_number: seasonNumber,
            eps_in_season: epInSeason,
            streaming_service: streaming,
            number_episodes_watched: numberEpisodeWatched,
            series_completed: watched
        };

        try{
            if(invalidExpression){
                setMessage("The number of episodes watched cannot exceed the number of episodes in the season.");
            }
            else{
                await SaveShow(series);
                console.log("Saved", series)

                setIsSuccess(true);
                setDisplayPopUp(true);
                setTimeout(() => navigate("/dashboard"), 3000);
            }
        }
        catch(error){
            console.error("Can't add TV show");
            setIsSuccess(false);
            setDisplayPopUp(true);


        }
    }

    return(
        <div>
            <div className="navbar">
                <Navbar />
            </div>

            <div className="entry_form">

                <p>Enter Show Information to Keep Track</p>

                <form className="form_show_details" onSubmit={generate} >

                    <div className="form_details">
                        <label>
                            Show's name:
                        </label>
                        <input name="name_show" type="text"
                               onChange={(event) => setSeriesName(event.currentTarget.value)} value={seriesName} />
                    </div>

                    <div className="form_details">
                        <label>
                            What is the name of the episode?:
                        </label>
                        <input name="episode" type="text"
                               onChange={(event) => setEpisode(event.currentTarget.value)} value={episode}/>
                    </div>

                    <div className="form_details">
                        <label>
                            What season are you on:
                        </label>
                        <input name="seasons" type="number"
                               onChange={(event) => setSeasonNumber(Number(event.currentTarget.value))} value={seasonNumber} />
                    </div>

                    <div className="form_details">
                        <label>
                            How many episodes are in the season:
                        </label>
                        <input name="ep_in_season" type="number"
                               onChange={(event) => setEpInSeason(Number(event.currentTarget.value))} value={epInSeason}/>
                    </div>

                    <div className="form_details">
                        <label>
                            What streaming service is the show on?:
                        </label>
                        <input name="streaming" type="text"
                               onChange={(event) => setStreaming(event.currentTarget.value)} value={streaming}/>
                    </div>

                    <div className="form_details">
                        <label>
                            How many episodes have you watched in the season?:
                        </label>
                        <input name="watched" type="number"
                               onChange={(event) => setNumberEpisodeWatched(Number(event.currentTarget.value))} value={numberEpisodeWatched} />
                    </div>

                    <div className="form_details">
                        <label>
                            Have you finished the show?:
                        </label>
                        <input name ="completed_show" type="checkbox"
                               onChange={(event) => setWatched(event.currentTarget.checked)} checked={watched}/>
                    </div>

                    <button type="submit" className="save" >Save</button>

                </form>

                <div className="expression_message">
                    {invalidExpression ? message : null}
                </div>


                <button type="button" className="back" onClick={()=>navigate('/dashboard')}>Back</button>

                {displayPopUp && (<PopUpAction success={isSuccess} onClose={()=> {
                        setDisplayPopUp(false);
                        if(isSuccess){
                            navigate("/dashboard");
                        }
                    }}
                    />
                )}
            </div>
        </div>
    );
}
export default GenerateEntry;