/**
 * Custom Jest transform for the game's browser-global source files.
 *
 * Transforms class declarations into global assignments and appends
 * module.exports so Jest's coverage instrumentor can track the code.
 */
module.exports = {
  process(sourceText, sourcePath) {
    let code = sourceText;

    // Transform: class Foo extends Bar { → global.Foo = class Foo extends global.Bar {
    code = code.replace(
      /^class\s+(\w+)\s+extends\s+(\w+)/m,
      'global.$1 = class $1 extends global.$2'
    );

    // Transform: class Foo { → global.Foo = class Foo {
    code = code.replace(
      /^class\s+(\w+)\s*\{/m,
      'global.$1 = class $1 {'
    );

    // Extract class name for module.exports
    const classMatch = sourceText.match(/^class\s+(\w+)/m);
    if (classMatch) {
      code += `\nmodule.exports = global.${classMatch[1]};\n`;
    }

    return { code };
  },
};
