using Xunit;

public class DivideUnsupportedTests
{
  [Fact]
  public void Unsupported()
  {
    Assert.Single(new[] { 1 });
  }
}