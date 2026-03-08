
import { motion, AnimatePresence } from 'framer-motion';
import { CgClose } from 'react-icons/cg';

const Modal = ({ isOpen, onClose, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
        <motion.div
          className="relative w-full max-w-4xl rounded-lg bg-gray-900 p-0 shadow-lg max-h-[90vh] flex flex-col"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
        >
          <div className="sticky top-0 z-10 bg-gray-900 p-4 rounded-t-lg flex justify-end">
            <button
              onClick={onClose}
              className="text-2xl text-gray-400 hover:text-white"
            >
              <CgClose />
            </button>
          </div>
          <div className="overflow-y-auto p-8 flex-1 modal-scrollbar">
            {children}
          </div>
        </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
