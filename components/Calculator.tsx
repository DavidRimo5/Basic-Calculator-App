import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type CalculatorState = {
  display: string;
  previousValue: string;
  operation: string | null;
  waitingForOperand: boolean;
};

export default function Calculator() {
  const [state, setState] = useState<CalculatorState>({
    display: '0',
    previousValue: '',
    operation: null,
    waitingForOperand: false,
  });

  const handleNumber = (num: string) => {
    setState(prev => ({
      ...prev,
      display: prev.waitingForOperand ? num : prev.display === '0' ? num : prev.display + num,
      waitingForOperand: false,
    }));
  };

  const handleDecimal = () => {
    setState(prev => {
      if (prev.waitingForOperand) {
        return { ...prev, display: '0.', waitingForOperand: false };
      }
      if (prev.display.includes('.')) return prev;
      return { ...prev, display: prev.display + '.' };
    });
  };

  const handleOperation = (op: string) => {
    const inputValue = state.display;

    setState(prev => {
      if (prev.operation && !prev.waitingForOperand) {
        const result = calculate(prev.previousValue, inputValue, prev.operation);
        return {
          display: result,
          previousValue: result,
          operation: op,
          waitingForOperand: true,
        };
      }

      return {
        display: inputValue,
        previousValue: inputValue,
        operation: op,
        waitingForOperand: true,
      };
    });
  };

  const calculate = (prev: string, current: string, op: string): string => {
    const prevNum = parseFloat(prev);
    const currentNum = parseFloat(current);

    if (isNaN(prevNum) || isNaN(currentNum)) return current;

    let result: number;
    switch (op) {
      case '+':
        result = prevNum + currentNum;
        break;
      case '-':
        result = prevNum - currentNum;
        break;
      case '*':
        result = prevNum * currentNum;
        break;
      case '/':
        result = currentNum !== 0 ? prevNum / currentNum : NaN;
        break;
      default:
        return current;
    }

    return isNaN(result) ? 'Error' : result.toString();
  };

  const handleEquals = () => {
    if (state.operation && !state.waitingForOperand) {
      const result = calculate(state.previousValue, state.display, state.operation);
      setState({
        display: result,
        previousValue: '',
        operation: null,
        waitingForOperand: true,
      });
    }
  };

  const handleClear = () => {
    setState({
      display: '0',
      previousValue: '',
      operation: null,
      waitingForOperand: false,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.displayContainer}>
        <Text style={styles.display}>{state.display}</Text>
      </View>

      <View style={styles.buttonsContainer}>
        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.functionButton]} onPress={handleClear}>
            <Text style={styles.functionButtonText}>C</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.functionButton]}
            onPress={() => handleOperation('/')}
          >
            <Text style={styles.buttonText}>/</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.functionButton]}
            onPress={() => handleOperation('*')}
          >
            <Text style={styles.buttonText}>*</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.functionButton]}
            onPress={() => handleOperation('-')}
          >
            <Text style={styles.buttonText}>-</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handleNumber('7')}>
            <Text style={styles.buttonText}>7</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumber('8')}>
            <Text style={styles.buttonText}>8</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumber('9')}>
            <Text style={styles.buttonText}>9</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.functionButton]}
            onPress={() => handleOperation('+')}
          >
            <Text style={styles.buttonText}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handleNumber('4')}>
            <Text style={styles.buttonText}>4</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumber('5')}>
            <Text style={styles.buttonText}>5</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumber('6')}>
            <Text style={styles.buttonText}>6</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.equalButton]}
            onPress={handleEquals}
          >
            <Text style={styles.buttonText}>=</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={styles.button} onPress={() => handleNumber('1')}>
            <Text style={styles.buttonText}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumber('2')}>
            <Text style={styles.buttonText}>2</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => handleNumber('3')}>
            <Text style={styles.buttonText}>3</Text>
          </TouchableOpacity>
          <View style={styles.button} />
        </View>

        <View style={styles.row}>
          <TouchableOpacity style={[styles.button, styles.zeroButton]} onPress={() => handleNumber('0')}>
            <Text style={styles.buttonText}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={handleDecimal}>
            <Text style={styles.buttonText}>.</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    paddingTop: 40,
    paddingHorizontal: 16,
    justifyContent: 'flex-start',
  },
  displayContainer: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 40,
    marginBottom: 30,
    justifyContent: 'center',
    alignItems: 'flex-end',
    minHeight: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  display: {
    fontSize: 48,
    fontWeight: '600',
    color: '#ffffff',
    letterSpacing: 1,
  },
  buttonsContainer: {
    flex: 1,
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  button: {
    flex: 1,
    backgroundColor: '#333333',
    borderRadius: 12,
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  functionButton: {
    backgroundColor: '#444444',
  },
  equalButton: {
    backgroundColor: '#ff9500',
  },
  zeroButton: {
    flex: 2,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#ffffff',
  },
  functionButtonText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#ff9500',
  },
});
