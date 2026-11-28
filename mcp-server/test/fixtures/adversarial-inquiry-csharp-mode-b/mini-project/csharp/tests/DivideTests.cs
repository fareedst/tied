using Xunit;
using Fixture.Divide;

public class DivideTests
{
  [Fact]
  public void Success()
  {
    var got = Divide.Run(6, 2);
    Assert.Equal(3, got);
    Assert.Throws<System.DivideByZeroException>(() => Divide.Run(1, 0));
  }
}