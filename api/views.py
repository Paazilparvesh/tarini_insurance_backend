from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import broker_user

@api_view(['POST'])
def user_login(request):
        userEmail = request.data.get("email")
        password = request.data.get("password")
        print(userEmail,password)
        try:
            user_data = broker_user.objects.get(email=userEmail)
        except Exception as e:
              return Response(f"user not found",status=400)
        return Response({"message":"Login Successfull",
                     'email':user_data.email,
                     "name":user_data.name
                     })

@api_view(['POST'])
def register_broker(request):
      userName = request.data.get("name")
      userEmail = request.data.get('email')
      password = request.data.get("password")

      if broker_user.objects.filter(email=userEmail).exists():
            return Response(f"User Already Exist",status=400)
      
      try:
            user = broker_user.objects.create(
                  email = userEmail,
                  name=userName,
                  password=password
            )

            user.save()
      except Exception as e:
            return Response(f"{e}",status=400)
      
      return Response({"message":"User Registered Successfully"},status=201)