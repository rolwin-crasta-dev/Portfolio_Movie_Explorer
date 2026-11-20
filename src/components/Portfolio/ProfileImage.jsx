// components/Portfolio/ProfileImage.jsx

export default function ProfileImage({ currentImage, onCyclePhoto}) {
    return (
        <div className="profile-image-container">
            <img src={currentImage} alt="Profile Avatar" className="profile-img" />
            <button className="btn-secondary" onclick={onCyclePhoto}>
                Change Photo
            </button>
        </div>
    );
}