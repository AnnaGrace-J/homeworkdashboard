import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Button from "./Button";
import CustomModal from "./CustomModal";

function Sidebar() {

    const navigate = useNavigate();
    const [activeModal, setActiveModal] = useState<string | null>(null);

    function closeModal() {
        setActiveModal(null);
    }

    function handleHomeClick() {
        navigate("/home");
    }

    function handleMyDriveClick() {
        navigate("/myDrive");
    }

    function handleComputers() {
        navigate("/computers");
    }

    function handleSharedWithMe() {
        navigate("/sharedWithMe");
    }

    function handleRecent() {
        navigate("/recent");
    }

    function handleStarred() {
        navigate("/starred");
    }

    function handleSpam() {
        navigate("/spam");
    }

    function handleTrash() {
        navigate("/trash");
    }

    function handleStorage() {
        navigate("/storage");
    }

    function handleGetMoreStorage() {
        navigate("/getMoreStorage");
    }

    return (
        <>
            <div
                className="d-flex flex-column p-3"
                style={{
                    width: "260px",
                    height: "100vh",
                    backgroundColor: "#f8f9fa"
                }}
            >
                {/* New Button */}
                <div className="mb-4">
                    <div className="shadow-sm" style={{ borderRadius: "16px" }}>
                        <Button
                            label="+  New"
                            onClick={() => setActiveModal("new")}
                        />
                    </div>
                </div>

                {/* Menu Items */}
                <div className="d-flex flex-column gap-2">

                    {renderItem("home", "Home", handleHomeClick)}
                    {renderItem("folder", "My Drive", handleMyDriveClick)}
                    {renderItem("computer", "Computers", handleComputers)}
                    {renderItem("group", "Shared with me", handleSharedWithMe)}
                    {renderItem("schedule", "Recent", handleRecent)}
                    {renderItem("star", "Starred", handleStarred)}
                    {renderItem("report", "Spam", handleSpam)}
                    {renderItem("delete", "Trash", handleTrash)}
                    {renderItem("cloud", "Storage", handleStorage)}

                </div>

                {/* Storage Section */}
                <div className="mt-4 px-3">
                    <div className="progress" style={{ height: "6px" }}>
                        <div className="progress-bar" style={{ width: "30%" }}></div>
                    </div>

                    <p className="mt-2 text-muted small">
                        4.42 GB of 15 GB used
                    </p>

                    <button
                        className="btn btn-outline-primary rounded-pill w-100"
                        onClick={handleGetMoreStorage}
                    >
                        Get more storage
                    </button>
                </div>
            </div>

            {/* Modal */}
            {activeModal === "new" && (
                <CustomModal title="Create New" closeModal={closeModal}>
                    Here you can create a new file or folder ✅
                </CustomModal>
            )}
        </>
    );
}

/* Reusable Menu Item */
function renderItem(icon: string, label: string, onClick?: () => void) {
    return (
        <div className="sidebar-item" onClick={onClick}>
            <span className="material-symbols-outlined me-3">
                {icon}
            </span>
            <span>{label}</span>
        </div>
    );
}

export default Sidebar;
