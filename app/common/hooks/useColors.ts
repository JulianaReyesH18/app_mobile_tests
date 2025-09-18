interface UseColorsProps {
  num?: number;
  isRating?: boolean;
}

const useColors = ({num, isRating = false}: UseColorsProps) => {
  if (num === undefined) {
    return 'emptyGray';
  }

  if (num >= 76 || (isRating && num >= 3.6)) {
    return 'stateSuccess';
  }

  if (num > 40 || (isRating && num > 2)) {
    return 'rating';
  }

  return 'stateError';
};

export {useColors};
