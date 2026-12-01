
import { motion } from "framer-motion";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#090909]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.0005, ease: "easeOut" }}
    >
      {/* Minimal Progress Bar */}
      <div className="w-[220px] sm:w-[280px] h-[3px] rounded-full bg-white/15 overflow-hidden">
        <motion.div
          className="h-full bg-white rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{
            duration: 0.005,
            ease: "easeInOut",
          }}
        />
      </div>
    </motion.div>
  );
}
