import {useNavigate} from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { FaThumbsUp } from "react-icons/fa6";
import disgust from "./assets/disgust.png";
import './ShowTile.css';
import {UpdateShow} from "./CRUD.jsx";
import {useState} from "react";


export  default function ShowTile({allShowsList, onRateChange}) {
    const navigate = useNavigate();

    const rating=["heart", "like", "hate"];
    const [savingShowId, setSavingShowId] = useState(null)

    async function HandleIconClick(feeling, show){
        if(!rating.includes(feeling) || savingShowId === show.id) return;

        try{
            if(rating.includes(feeling)){
                const changeRating = show.rating_show === feeling ? null: feeling;
                await UpdateShow(show.id,{rating_show: changeRating});

                if(typeof onRateChange === "function"){
                    onRateChange(show.id, changeRating)
                }
            }
        }
        catch(error){
            console.error(error.message)
        }
        finally{
            setSavingShowId(null);
        }
    }

    return (
        <div className="show_title">
            <div className="row">
                {allShowsList.map((show) => (

                    <div className="column" key={show.id}>
                        <h3>{show.show_name}</h3>

                        <div className="rate">
                            <div className="Hearts">
                                <button className={`heart ${show.rating_show === "heart" ? "active" : ""}`}
                                        type="button"
                                        onClick={() => HandleIconClick("heart", show)}
                                        disabled={savingShowId === show.id}>
                                    <FaHeart />
                                </button>
                            </div>

                            <div className="thumb_up">
                                <button className={`like ${show.rating_show === "like" ? "active" : ""}`}
                                        type="button"
                                        onClick={()=> HandleIconClick("like", show)}
                                        disabled={savingShowId === show.id}>
                                    <FaThumbsUp />
                                </button>
                            </div>

                            <div className="disgust">
                                <button className={`hate ${show.rating_show === "hate" ? "active": ""}`}
                                        type="button"
                                        onClick={()=>HandleIconClick("hate", show)}
                                        disabled={savingShowId === show.id}>
                                <img src={disgust} alt="A picture of a disgust emoji"/>
                                </button>
                            </div>

                            <div className="view_details">
                                <button
                                    type="button"
                                    onClick={() => navigate(`/show/${show.id}`)}
                                >
                                    View Information
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}