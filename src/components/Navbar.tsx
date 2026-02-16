import { useState } from "react";
import CustomModal from "./CustomModal";

function Navbar() {

    const [activeModal, setActiveModal] = useState<string | null>(null);

    function closeModal() {
        setActiveModal(null);
    }

    return (
        <>
            <nav className="navbar bg-light px-3 d-flex align-items-center justify-content-between">

                {/* LEFT - Logo */}
                <div className="d-flex align-items-center gap-2">
                    <img
                        src="https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_48dp.png"
                        alt="Drive Logo"
                        width="40"
                    />
                    <span className="fs-4 text-secondary">Drive</span>
                </div>

                {/* CENTER - Search Bar */}
                <div className="flex-grow-1 d-flex justify-content-center">
                    <div
                        className="d-flex align-items-center px-3"
                        style={{
                            backgroundColor: "#e9eef6",
                            borderRadius: "30px",
                            width: "60%",
                            height: "45px"
                        }}
                    >
                        <span className="material-symbols-outlined text-secondary me-3">
                            search
                        </span>

                        <input
                            type="text"
                            placeholder="Search in Drive"
                            className="form-control border-0 bg-transparent shadow-none"
                        />

                        <span className="material-symbols-outlined text-secondary ms-3">
                            tune
                        </span>
                    </div>
                </div>

                {/* RIGHT - Icons */}
                <div className="d-flex align-items-center gap-4">

                    <span
                        className="material-symbols-outlined text-secondary"
                        style={{ cursor: "pointer" }}
                        onClick={() => setActiveModal("check")}
                    >
                        check_circle
                    </span>

                    <span
                        className="material-symbols-outlined text-secondary"
                        style={{ cursor: "pointer" }}
                        onClick={() => setActiveModal("help")}
                    >
                        help
                    </span>

                    <span
                        className="material-symbols-outlined text-secondary"
                        style={{ cursor: "pointer" }}
                        onClick={() => setActiveModal("settings")}
                    >
                        settings
                    </span>

                    <span
                        className="material-symbols-outlined text-secondary"
                        style={{ cursor: "pointer" }}
                        onClick={() => setActiveModal("apps")}
                    >
                        apps
                    </span>

                    <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5e1EyiadwPhvdwSSZxK5P0o45hdjBNrB3cA&s"
                        alt="profile"
                        className="rounded-circle"
                        width="35"
                        height="35"
                    />
                </div>

            </nav>

            {/* MODALS */}
            {activeModal === "check" && (
                <CustomModal title="Drive Status" closeModal={closeModal}>
                    Everything is working properly ✅
                </CustomModal>
            )}

            {activeModal === "help" && (
                <CustomModal title="Help" closeModal={closeModal}>
                    How can we help you?
                </CustomModal>
            )}

            {activeModal === "settings" && (
                <CustomModal title="Settings" closeModal={closeModal}>
                    Settings panel goes here.
                </CustomModal>
            )}

            {activeModal === "apps" && (
                <CustomModal title="Google Apps" closeModal={closeModal}>
                    App grid will appear here.
                </CustomModal>
            )}
        </>
    );
}

export default Navbar;
