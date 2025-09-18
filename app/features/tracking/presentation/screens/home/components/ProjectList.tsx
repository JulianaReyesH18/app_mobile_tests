import React from 'react';
import ProjectListItem from './ProjectListItem';
import {Divider} from 'react-native-paper';
import {View} from 'react-native';
import {Skeleton} from '@rneui/themed';
import tw from 'styles';
import {ProjectEntity} from '@app/features/tracking/domain/entities/project';

export type ProjectListPropsType = {
  projects?: ProjectEntity[] | null;
  isLoading: boolean;
};

const ProjectList = ({projects, isLoading}: ProjectListPropsType) => {
  if (isLoading) {
    return (
      <View style={tw`px-5 py-4 flex flex-row gap-3`}>
        <Skeleton style={tw`w-22 aspect-square rounded-md`} />
        <View style={tw`flex-1 gap-4`}>
          <Skeleton style={tw`h-4 rounded-md w-2/3`} />
          <Skeleton style={tw`h-12 rounded-md`} />
        </View>
      </View>
    );
  }

  if (!projects) {
    return null;
  }

  return (
    <>
      {projects.map((project, index, array) => (
        <View key={project.id}>
          <ProjectListItem project={project} />
          {index !== array.length - 1 && <Divider />}
        </View>
      ))}
    </>
  );
};

export default ProjectList;
