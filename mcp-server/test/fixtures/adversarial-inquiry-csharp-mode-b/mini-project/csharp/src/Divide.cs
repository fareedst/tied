namespace Fixture.Divide;

public static class Divide
{
  public static int Run(int a, int b)
  {
    if (b == 0) throw new System.DivideByZeroException();
    return a / b;
  }
}