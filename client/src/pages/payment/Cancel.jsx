export default function Cancel() {
    setTimeout(() => window.location.href = '/', 2000)

    return (
        <div className="cancel-page">
            <i style={{ color: "red" }} className="fa-solid fa-circle-xmark"></i>
            <h2>Your payment was unsuccessful!</h2>
        </div>
    )
}