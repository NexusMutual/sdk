import nexusSdk, * as namedExports from './index';

// NexusSdkDefaultExport is written by hand, and TypeScript does not flag a spread that adds keys the
// annotation lacks. This fails to compile when a runtime named export is missing from that type.
type UntypedDefaultExportKeys = Exclude<keyof typeof namedExports, keyof typeof nexusSdk | 'default'>;
const defaultExportTypeIsComplete: [UntypedDefaultExportKeys] extends [never] ? true : false = true;

describe('default export', () => {
  it('types every runtime named export', () => {
    expect(defaultExportTypeIsComplete).toBe(true);
  });

  it('exposes every runtime named export', () => {
    const named = Object.keys(namedExports)
      .filter(key => key !== 'default')
      .sort();
    expect(Object.keys(nexusSdk).sort()).toEqual(named);
  });
});
