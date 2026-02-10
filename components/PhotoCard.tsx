import Image from "next/image";

interface PhotoData {
  id: number;
  photographer: string;
  photographer_url: string;
  avg_color: string;
  src: {
    tiny: string;
    small: string;
  };
  alt: string;
}

interface PhotoCardProps {
  photo: PhotoData;
  isLiked: boolean;
  onToggleLike: (id: number) => void;
}

export default function PhotoCard({ photo, isLiked, onToggleLike }: PhotoCardProps) {
  return (
    <div className="flex items-start justify-between rounded-lg bg-white max-w-[500px] w-full mx-auto">
      {/* Star Icon */}
      <div
        className="relative -top-[6px] text-2xl cursor-pointer mr-3 flex-shrink-0 self-start w-[20px] h-[20px]"
        onClick={() => onToggleLike(photo.id)}
        style={{ color: isLiked ? '#ffd600' : '#9ca3af' }}
      >
        {isLiked ? '★' : '☆'}
      </div>

      {/* Image */}
      <Image
        src={photo.src.small}
        alt={photo.alt}
        width={75}
        height={75}
        className="rounded-md min-w-[75px] min-h-[75px] max-w-[75px] max-h-[75px] mr-3"
      />

      {/* Photo Details */}
      <div className="flex flex-col flex-grow items-start justify-start">
        <span className="font-['Helvetica'] font-bold text-sm leading-[1] mb-1">
          {photo.photographer}
        </span>
        <span className="font-['Helvetica'] font-normal text-sm leading-[1] mb-1">
          {photo.alt}
        </span>
        <div className="flex items-center">
          <span 
            className="font-['Helvetica'] font-normal text-sm leading-[1] mr-2"
            style={{ color: photo.avg_color }}
          >
            {photo.avg_color}
          </span>
          <div
            className="w-3 h-3"
            style={{ backgroundColor: photo.avg_color }}
          ></div>
        </div>
      </div>

      {/* Portfolio Link */}
      <a
        href={photo.photographer_url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center text-blue-600 hover:underline ml-[10px] flex-shrink-0 font-['Helvetica'] font-normal text-xs leading-[1]"
      >
        <Image src="/links.svg" alt="Portfolio link" width={16} height={16} className="mr-1" />
        <span>Portfolio</span>
      </a>
    </div>
  );
}
