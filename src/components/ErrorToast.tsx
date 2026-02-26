interface Props {
  message: string;
  onClose: () => void;
}

export default function ErrorToast({ message, onClose }: Props) {
  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 max-w-md w-full px-4">
      <div className="bg-red-900/90 backdrop-blur-sm text-red-100 rounded-lg p-3 shadow-lg flex items-start gap-3">
        <div className="text-red-300 text-lg leading-none mt-0.5">!</div>
        <div className="flex-1 text-sm">{message}</div>
        <button
          onClick={onClose}
          className="text-red-300 hover:text-white text-lg leading-none cursor-pointer"
        >
          x
        </button>
      </div>
    </div>
  );
}
