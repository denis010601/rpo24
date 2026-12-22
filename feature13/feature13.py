a = int(input())
b = int(input())

def nod(a, b):
    while b:
        a, b = b, a % b
    return a

def nok(a, b):
    return a * b // nod(a, b)