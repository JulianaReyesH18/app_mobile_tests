import React, {useRef} from 'react';
import {View} from 'react-native';
import tw from 'styles';
import TagOption from './TagOption';
import AddNewTagButton from './AddNewTagButton';
import {unionBy} from 'lodash';

export type Tag = {
  id: string;
  label: string;
  value: string;
};

interface TagSelectableListProps {
  tags: Tag[] | undefined;
  selectedTags: Tag[] | undefined;
  onChangeTags: (value: Tag[]) => void;
  maxTags?: number;
}

export default function TagSelectableList({
  tags,
  selectedTags,
  onChangeTags,
  maxTags = 4,
}: Readonly<TagSelectableListProps>) {
  const tagsToRenderRef = useRef<Tag[]>(unionBy(tags, selectedTags, 'id'));

  const hasAvailableTags = selectedTags ? selectedTags.length < maxTags : true;
  const getIsSelected = (tagId: string) =>
    !!selectedTags && selectedTags?.some(selected => selected?.id === tagId);

  const handleSelectTag = (tag: Tag) => {
    const isSelected = getIsSelected(tag?.id);

    if (!hasAvailableTags && !isSelected) {
      return;
    }

    if (isSelected) {
      const filteredTags = selectedTags?.filter(t => t?.id !== tag?.id) ?? [];
      onChangeTags(filteredTags);
    } else {
      const newTags = selectedTags ? [...selectedTags, tag] : [tag];
      onChangeTags(newTags);
    }
  };

  const handleAddTag = (newTag: Tag) => {
    const trimmedCustomTag = newTag.value.trim();

    const isNewTag = !tagsToRenderRef.current?.some(
      tag => tag.value === trimmedCustomTag,
    );

    if (isNewTag) {
      tagsToRenderRef.current = [
        ...tagsToRenderRef.current,
        {
          id: newTag?.id,
          label: trimmedCustomTag,
          value: trimmedCustomTag,
        },
      ];
    }

    const isSelected = getIsSelected(newTag.id);

    if (!isSelected && hasAvailableTags) {
      const newTags = selectedTags ? [...selectedTags, newTag] : [newTag];
      onChangeTags(newTags);
    }

    if (!isSelected && !hasAvailableTags) {
      onChangeTags(selectedTags ?? []);
    }
  };

  if (!tags) {
    return null;
  }

  return (
    <>
      <View style={tw`flex-row flex-wrap gap-2 my-2`}>
        {tagsToRenderRef.current.map((tag, index) => {
          const isSelected = getIsSelected(tag?.id);

          return (
            <TagOption
              key={`${tag}-${index}`}
              label={tag?.label}
              isSelected={!!isSelected}
              onPress={() => handleSelectTag(tag)}
            />
          );
        })}
      </View>
      <View style={tw`flex-row flex-wrap mb-2`}>
        <AddNewTagButton onConfirm={handleAddTag} />
      </View>
    </>
  );
}
