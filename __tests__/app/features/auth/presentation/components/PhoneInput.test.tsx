import PhoneInput from '@app/features/auth/presentation/screens/verify_account/components/PhoneInput';
import {countryBuilder} from '@mocks/countryBuilder';
import {render, screen, userEvent} from '@testing-library/react-native';
import React from 'react';

jest.mock('@react-navigation/native', () => {
  return {
    useIsFocused: jest.fn(),
  };
});

describe('PhoneInput', () => {
  const placeholder = 'Phone number';
  const label = 'Phone number label';
  const helperText = 'Phone number helper text';

  it('renders correctly', () => {
    render(
      <PhoneInput
        country={countryBuilder.one()}
        onChange={() => {}}
        setCountry={() => {}}
        value=""
        placeholder={placeholder}
        label={label}
        helperText={helperText}
      />,
    );

    const labelComponent = screen.getByText(label);
    const inputComponent = screen.getByPlaceholderText(placeholder);
    const helperTextComponent = screen.getByText(helperText);
    const imageComponent = screen.getByTestId('country-flag-image');

    expect(labelComponent).toBeDefined();
    expect(inputComponent).toBeDefined();
    expect(helperTextComponent).toBeDefined();
    expect(imageComponent).toBeDefined();
  });

  it('handles input change correctly', async () => {
    const mockOnChange = jest.fn();

    const user = userEvent.setup();
    render(
      <PhoneInput
        country={countryBuilder.one()}
        onChange={mockOnChange}
        setCountry={() => {}}
        value={undefined}
        placeholder={placeholder}
        label={label}
        helperText={helperText}
      />,
    );

    const inputComponent = screen.getByTestId('phone-input');

    await user.type(inputComponent, '123456');
    expect(mockOnChange).toHaveBeenNthCalledWith(6, '123456');
    expect(inputComponent).toHaveDisplayValue('123456');

    await user.clear(inputComponent);
    expect(mockOnChange).toHaveBeenCalledWith('');
    expect(inputComponent).toHaveDisplayValue('');

    await user.paste(inputComponent, '789');
    expect(mockOnChange).toHaveBeenCalledWith('789');
    expect(inputComponent).toHaveDisplayValue('789');
  });
});
