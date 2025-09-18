import OrbidiText from '@app/common/components/OrbidiText';
import {widthWithPadding} from '@app/common/constants/deviceConstants';
import {Text, View} from 'react-native';
import {LineChart} from 'react-native-gifted-charts';
import {Icon} from 'react-native-paper';
import tw from 'styles';
import {style} from 'twrnc';

type DataItem = {
  value: number;
};

type DataEntry = {
  name: string;
  color: string;
  data: DataItem[];
};

const data: DataEntry[] = [
  {
    name: 'Jumbó',
    color: '#6E3FF3',
    data: [
      {value: 0.2},
      {value: 0.6},
      {value: 0.7},
      {value: 1.8},
      {value: 1.8},
    ],
  },
  {
    name: 'Groove',
    color: '#F580FF',

    data: [
      {value: 0.4},
      {value: 1.0},
      {value: 1.1},
      {value: 1.0},
      {value: 1.0},
    ],
  },
];

export default function Chart() {
  data.map((item, index) => {
    item.data = item.data.map((point, index) => {
      const isFirst = index === 0;
      const isLast = index === item.data.length - 1;

      const stringVal = point.value.toFixed(1);

      return {
        onPress: () => {
          console.log('point pressed');
        },
        id: index,
        stripStrokeDashArray: [5, 5],
        value: point.value,
        customDataPoint: () => (
          <CustomDataPoint data={item} isFirst={isFirst} isLast={isLast} />
        ),
        color: item.color,
        focusEnabled: true,
        isFirst: isFirst,
        isLast: isLast,
        stripHeight: 180,
        stripColor: 'black',
        dataPointLabelComponent: () => (
          <CustomLabel val={stringVal} color={item.color} isFirst={isFirst} />
        ),
      };
    });

    return {
      id: index,
      data: item.data,
    };
  });

  function getMaxValue(): number {
    let max = 0;

    data.forEach(line => {
      line.data.forEach(point => {
        if (point.value > max) {
          max = point.value;
        }
      });
    });

    if (max > 0) {
      return Math.ceil(max);
    }

    return 0;
  }

  function generateSteps(maxValue: number): string[] {
    const steps: string[] = [];
    const stepSize = 0.5;

    for (let i = 0; i <= maxValue; i += stepSize) {
      steps.push(i.toFixed(1));
    }

    return steps;
  }

  return (
    <View
      style={tw`bg-white justify-between rounded-xl border border-tagNeutralBorder p-4 h-74`}>
      <View style={tw`flex-row items-center justify-between mb-2`}>
        <OrbidiText
          text="Sema 24 - 10 de junio de 2024"
          style={tw`text-xs text-textSub font-geistSemiBold`}
        />
        <OrbidiText
          text="Actualización en 23:30"
          style={tw`text-xs text-textSoft`}
        />
      </View>
      <LineChart
        height={180}
        width={widthWithPadding - 64}
        yAxisThickness={0}
        xAxisThickness={0}
        rulesType="solid"
        data={data[0].data}
        data2={data[1].data}
        color1={data[0].color}
        color2={data[1].color}
        stepValue={0.5}
        xAxisLabelsVerticalShift={10}
        maxValue={getMaxValue()}
        yAxisLabelTexts={generateSteps(getMaxValue())}
        xAxisLabelTexts={['S1', 'S2', 'S3', 'S4', 'S5']}
        showTextOnFocus
        focusEnabled
        endSpacing={0}
        showStripOnFocus
      />
      <View style={tw`flex-row items-center gap-4 justify-center mt-2`}>
        {data.map((line, index) => {
          return (
            <View style={tw`flex-row items-center gap-1`} key={index}>
              <View
                style={[
                  tw`w-2 h-2 bg-red rounded-0.5`,
                  style({backgroundColor: line.color}),
                ]}
              />
              <OrbidiText
                text={line.name}
                style={tw`text-xs text-textSub font-geistSemiBold`}
              />
            </View>
          );
        })}
      </View>
    </View>
  );
}

const CustomLabel = ({
  val,
  color,
  isFirst,
}: {
  val: string;
  color: string;
  isFirst: boolean;
}) => {
  const margin = isFirst ? 'ml-10' : 'ml--10';

  return (
    <View style={tw`${margin} mt--1`}>
      <View
        style={[
          tw`flex-row bg-white py-1 px-2
        rounded-full items-center justify-center gap-1 shadow-lg`,
          style({borderColor: color, borderWidth: 1}),
        ]}>
        <Icon source="arrow-up" size={12} />
        <Text>{val}</Text>
      </View>
    </View>
  );
};

const CustomDataPoint = ({
  data,
  isFirst,
  isLast,
}: {
  data: DataEntry;
  isFirst: boolean;
  isLast: boolean;
}) => {
  const position = isFirst ? 'first' : isLast ? 'last' : 'middle';

  if (position === 'middle') {
    return <></>;
  }

  return (
    <View
      style={[
        tw`w-3 h-3 rounded-full mb-1`,
        {
          backgroundColor: data.color,
        },
      ]}
    />
  );
};
