import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";

function Player({
    name,
    team,
    nationality,
    jerseyNumber,
    age,
    imageUrl
}) {
    return ( <
        Card style = {
            {
                width: "18rem",
                border: "none",
                borderRadius: "22px",
                overflow: "hidden",
                boxShadow: "0 12px 30px rgba(0, 0, 0, 0.18)",
                backgroundColor: "#ffffff"
            }
        } >
        <
        Card.Img variant = "top"
        src = { imageUrl }
        alt = { name }
        style = {
            {
                height: "260px",
                objectFit: "cover"
            }
        }
        />

        <
        Card.Body style = {
            {
                padding: "22px"
            }
        } >
        <
        Card.Title style = {
            {
                fontSize: "1.4rem",
                fontWeight: "800",
                color: "#111827"
            }
        } >
        { name } <
        /Card.Title>

        <
        Card.Text style = {
            {
                color: "#4b5563",
                lineHeight: "1.8"
            }
        } >
        <
        strong > Équipe: < /strong> {team} <
        br / >
        <
        strong > Nationalité: < /strong> {nationality} <
        br / >
        <
        strong > Âge: < /strong> {age} ans <
        br / >
        <
        strong > Numéro: < /strong>{" "} <
        Badge bg = "primary"
        pill > #{ jerseyNumber } <
        /Badge> <
        /Card.Text> <
        /Card.Body> <
        /Card>
    );
}

Player.defaultProps = {
    name: "Joueur inconnu",
    team: "Équipe inconnue",
    nationality: "Nationalité inconnue",
    jerseyNumber: 0,
    age: 0,
    imageUrl: "https://via.placeholder.com/400x300?text=Joueur"
};

export default Player;