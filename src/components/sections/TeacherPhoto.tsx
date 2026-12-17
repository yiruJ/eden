interface TeacherPhotoProps {
  name: string;
  image: string | null;
  /** Leave empty where the teacher's name sits right beside the photo. */
  alt?: string;
  className?: string;
}

/** A teacher's photo, kept to the top so faces stay in frame, or their first initial if there is no photo yet. */
export function TeacherPhoto({ name, image, alt = `${name}, Eden Music Academy teacher`, className = '' }: TeacherPhotoProps) {
  if (!image) {
    return (
      <div className={`w-full h-full bg-primary/8 flex items-center justify-center ${className}`}>
        <span className="text-6xl font-display font-bold text-primary/30" aria-hidden="true">
          {name.charAt(0)}
        </span>
      </div>
    );
  }

  return (
    <img src={image} alt={alt} loading="lazy" className={`w-full h-full object-cover object-top ${className}`} />
  );
}
