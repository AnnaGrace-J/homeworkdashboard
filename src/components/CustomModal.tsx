type ModalProps = {
    title: string;
    closeModal: () => void;
    children: React.ReactNode;
};

function CustomModal({ title, closeModal, children }: ModalProps) {
    return (
        <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{ backgroundColor: "rgba(0,0,0,0.4)", zIndex: 1050 }}
            onClick={closeModal}
        >
            <div
                className="bg-white p-4 rounded shadow"
                style={{ width: "400px" }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5>{title}</h5>
                    <button className="btn-close" onClick={closeModal}></button>
                </div>

                {children}
            </div>
        </div>
    );
}

export default CustomModal;
