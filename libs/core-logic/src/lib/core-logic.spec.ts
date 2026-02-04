import { validarRut } from './core-logic';

describe('coreLogic', () => {
  it('should work', () => {
    expect(validarRut('12345678-9')).toBe(true);
  });
});
